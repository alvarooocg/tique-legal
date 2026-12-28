// Landing de Tique: lista de espera hasta el lanzamiento y botones de tienda después.
// Spec: Cont-App/docs/superpowers/specs/2026-12-14-landing-waitlist-design.md
(function () {
  // El día del lanzamiento: LAUNCHED = true y la URL de la App Store. Sin URL de
  // Google Play, el botón de Android no se enseña.
  var LAUNCHED = false;
  var STORE_IOS = '';
  var STORE_ANDROID = '';

  // Clave pública de Supabase (la misma que lleva la app). La tabla public.waitlist
  // solo deja insertar al rol anon: nadie puede leerla desde aquí.
  var SUPABASE_URL = 'https://sjeedmycjlblttymitoa.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_I_WXbDU3nAsXyDiLX4xDNA_BwJ5rHkr';

  var SHARE_TEXT = 'Mira esto: haces una foto al tique y Tique reparte las cuentas con tus amigos. ' +
    'Sale muy pronto en iPhone: https://tiqueapp.vercel.app/?utm_source=whatsapp&utm_medium=share&utm_campaign=lista';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) document.documentElement.classList.add('js-anim');
  setupScene();

  if (LAUNCHED) {
    document.querySelectorAll('.js-prelaunch').forEach(function (el) { el.hidden = true; });
    document.querySelectorAll('.js-launched').forEach(function (el) { el.hidden = false; });
    document.querySelectorAll('[data-store="ios"]').forEach(function (a) { a.href = STORE_IOS; });
    document.querySelectorAll('[data-store="android"]').forEach(function (a) {
      if (STORE_ANDROID) a.href = STORE_ANDROID; else a.hidden = true;
    });
    return;
  }

  var params = new URLSearchParams(location.search);
  var COMMON_DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.es', 'yahoo.com', 'icloud.com', 'hotmail.es', 'live.com', 'outlook.es', 'me.com'];

  function cut(value, max) { return value ? String(value).slice(0, max) : null; }

  // Distancia de edición pequeña, para «gmial.com» → «gmail.com».
  function distance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function suggestionFor(value) {
    var at = value.lastIndexOf('@');
    if (at < 1) return null;
    var domain = value.slice(at + 1).toLowerCase();
    if (!domain || COMMON_DOMAINS.indexOf(domain) !== -1) return null;
    var best = null, bestD = 3;
    COMMON_DOMAINS.forEach(function (d) {
      var dist = distance(domain, d);
      if (dist > 0 && dist < bestD) { best = d; bestD = dist; }
    });
    return best ? value.slice(0, at + 1) + best : null;
  }
  function emailProblem(value) {
    if (!value) return 'Escribe tu correo.';
    if (value.indexOf('@') === -1) return 'Falta la @ del correo.';
    if (!/^[^@\s]+@[^@\s]+$/.test(value)) return 'El correo tiene algún espacio o una @ de más.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value)) return 'Falta el final del correo, como .com o .es.';
    if (value.length > 254) return 'Ese correo es demasiado largo.';
    return null;
  }

  document.querySelectorAll('form[data-waitlist]').forEach(function (form) {
    var wrap = form.parentElement;
    var email = form.querySelector('input[name="email"]');
    var emailLabel = form.querySelector('[data-email-label]');
    var hint = form.querySelector('[data-android-hint]');
    var suggest = form.querySelector('[data-suggest]');
    var status = form.querySelector('[data-status]');
    var button = form.querySelector('button[type="submit"]');
    var doneBox = wrap.querySelector('[data-done]');
    var errors = {};
    form.querySelectorAll('[data-error]').forEach(function (el) { errors[el.getAttribute('data-error')] = el; });

    function platform() {
      var checked = form.querySelector('input[name="platform"]:checked');
      return checked ? checked.value : null;
    }
    function isAndroid(p) { return p === 'android' || p === 'ambas'; }
    function syncPlatform() {
      var android = isAndroid(platform());
      hint.hidden = !android;
      emailLabel.textContent = android ? 'Tu correo de Google' : 'Tu correo';
      email.placeholder = android ? 'tu.nombre@gmail.com' : 'tu@correo.com';
      if (platform()) setError('platform', '');
    }
    function setError(key, message) {
      errors[key].textContent = message;
      if (key === 'email') {
        if (message) email.setAttribute('aria-invalid', 'true');
        else email.removeAttribute('aria-invalid');
      }
    }
    function showSuggestion() {
      var s = suggestionFor(email.value.trim());
      suggest.hidden = !s;
      if (s) { suggest.textContent = '¿Querías decir ' + s + '?'; suggest.setAttribute('data-value', s); }
    }

    form.addEventListener('change', function (event) {
      if (event.target.name === 'platform') syncPlatform();
      if (event.target.name === 'consent' && event.target.checked) setError('consent', '');
    });
    email.addEventListener('blur', function () {
      showSuggestion();
      if (email.value.trim()) setError('email', emailProblem(email.value.trim()) || '');
    });
    email.addEventListener('input', function () {
      if (email.getAttribute('aria-invalid') && !emailProblem(email.value.trim())) setError('email', '');
      suggest.hidden = true;
    });
    suggest.addEventListener('click', function () {
      email.value = suggest.getAttribute('data-value');
      suggest.hidden = true;
      setError('email', '');
      email.focus();
    });

    form.choosePlatform = function (value) {
      var input = form.querySelector('input[name="platform"][value="' + value + '"]');
      if (input) { input.checked = true; syncPlatform(); }
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = '';
      var value = email.value.trim();
      var first = null;

      if (!platform()) { setError('platform', 'Elige qué móvil tienes.'); first = first || form.querySelector('input[name="platform"]'); }
      var problem = emailProblem(value);
      setError('email', problem || '');
      if (problem) first = first || email;
      if (!form.consent.checked) { setError('consent', 'Marca la casilla para que podamos escribirte.'); first = first || form.consent; }
      if (first) { first.focus(); return; }

      var body = {
        email: value,
        platform: platform(),
        segment: null,
        utm_source: cut(params.get('utm_source'), 100),
        utm_medium: cut(params.get('utm_medium'), 100),
        utm_campaign: cut(params.get('utm_campaign') || params.get('utm_content'), 100),
        referrer: cut(document.referrer, 300),
        consent: true
      };

      button.disabled = true;
      button.textContent = 'Apuntando…';

      fetch(SUPABASE_URL + '/rest/v1/waitlist', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(body)
      }).then(function (res) {
        // 409: el correo ya estaba. Se responde igual que un alta nueva para no
        // revelar a nadie si un correo está en la lista.
        if (res.ok || res.status === 409) return done(value, body.platform);
        throw new Error('HTTP ' + res.status);
      }).catch(function () {
        status.textContent = 'No hemos podido apuntarte. Revisa la conexión y vuelve a probar: lo que has escrito sigue ahí.';
        button.disabled = false;
        button.textContent = 'Apúntame';
      });
    });

    function done(address, p) {
      var text = doneBox.querySelector('[data-done-text]');
      text.textContent = '';
      var lead = 'Te escribimos a ';
      var tail = p === 'android'
        ? ' cuando abramos la prueba de Android, con el enlace para instalarla.'
        : p === 'ambas'
          ? ' cuando Tique salga en iPhone y cuando abramos la prueba de Android.'
          : ' cuando Tique esté en la App Store.';
      var b = document.createElement('b');
      b.textContent = address;
      text.append(lead, b, tail);
      doneBox.querySelector('[data-share]').href = 'https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT);
      form.hidden = true;
      doneBox.hidden = false;
      doneBox.focus();
    }

    doneBox.querySelector('[data-again]').addEventListener('click', function () {
      doneBox.hidden = true;
      form.hidden = false;
      button.disabled = false;
      button.textContent = 'Apúntame';
      email.select();
      email.focus();
    });
  });

  // ?movil=android (enlaces de reclutamiento) y el bloque de Android marcan Android.
  var heroForm = document.querySelector('#apuntate form[data-waitlist]');
  var fromUrl = params.get('movil');
  if (heroForm && (fromUrl === 'android' || fromUrl === 'ios' || fromUrl === 'ambas')) heroForm.choosePlatform(fromUrl);
  document.querySelectorAll('[data-platform]').forEach(function (link) {
    link.addEventListener('click', function () { heroForm.choosePlatform(link.getAttribute('data-platform')); });
  });

  // En el móvil, un botón fijo para volver al formulario cuando queda lejos.
  var dock = document.querySelector('[data-dock]');
  var close = document.querySelector('.close');
  if (dock && 'IntersectionObserver' in window) {
    var formVisible = true, closeVisible = false, pastForm = false, footVisible = false;
    var sync = function () { dock.hidden = formVisible || closeVisible || footVisible || !pastForm; };
    new IntersectionObserver(function (entries) {
      footVisible = entries[0].isIntersecting;
      sync();
    }).observe(document.querySelector('.foot'));
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        formVisible = e.isIntersecting;
        pastForm = !e.isIntersecting && e.boundingClientRect.top < 0;
      });
      sync();
    }).observe(document.getElementById('apuntate'));
    new IntersectionObserver(function (entries) {
      closeVisible = entries[0].isIntersecting;
      sync();
    }).observe(close);
  }

  // ---- Escena: cabecera, montón, escaneo, saldo, mes y recorrido por la app ----
  function money(value) {
    value = Math.round(value * 100) / 100;
    var sign = value < 0 ? '−' : '';
    return sign + Math.abs(value).toFixed(2).replace('.', ',') + ' €';
  }
  function tween(ms, step, done) {
    var start = null;
    function frame(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / ms);
      step(1 - Math.pow(1 - k, 3));
      if (k < 1) requestAnimationFrame(frame); else if (done) done();
    }
    requestAnimationFrame(frame);
  }
  // Llama una vez a fn cuando el elemento entra en pantalla.
  function onceVisible(el, threshold, fn) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) return fn();
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); fn(); }
    }, { threshold: threshold });
    io.observe(el);
  }

  function setupScene() {
    var animate = !reduceMotion && 'IntersectionObserver' in window;

    // Cabecera: fondo al bajar y botón «Apúntate» cuando el formulario ya no se ve.
    var top = document.querySelector('.top');
    var cta = document.querySelector('[data-top-cta]');
    var onScroll = function () { top.classList.toggle('is-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var heroForm = document.getElementById('apuntate');
    var closeForm = document.querySelector('.form-slip-end');
    if (cta && 'IntersectionObserver' in window) {
      var seen = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { seen[e.target === heroForm ? 'hero' : 'close'] = e.isIntersecting; });
        cta.classList.toggle('is-on', window.scrollY > 200 && !seen.hero && !seen.close);
      });
      io.observe(heroForm);
      if (closeForm) io.observe(closeForm);
    }

    // El menú marca la sección en la que estás.
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.top nav a[href^="#"]:not([data-top-cta])'));
    if (navLinks.length && 'IntersectionObserver' in window) {
      var mark = function (id) {
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      };
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.getAttribute('data-nav-owner')); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      // Una sección sin entrada propia en el menú cuenta como la anterior que sí la tiene.
      var navIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
      var owner = '';
      document.querySelectorAll('main > section').forEach(function (sec) {
        if (sec.id && navIds.indexOf(sec.id) !== -1) owner = sec.id;
        else if (sec.id === '' && sec.classList.contains('close')) owner = '';
        sec.setAttribute('data-nav-owner', owner);
        spy.observe(sec);
      });
    }

    // El montón sigue un poco al puntero, como papeles a distinta altura.
    var pile = document.querySelector('.pile');
    if (pile && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
      var raf = 0;
      window.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          pile.style.setProperty('--px', ((e.clientX / innerWidth) - .5).toFixed(3));
          pile.style.setProperty('--py', ((e.clientY / innerHeight) - .5).toFixed(3));
        });
      }, { passive: true });
    }

    // Escaneo: una franja recorre el tique y la IA marca cada línea.
    var scanStage = document.querySelector('.scan-stage');
    var paper = document.querySelector('[data-scan]');
    var counter = document.querySelector('[data-count-lines]');
    if (animate && paper) {
      var lines = paper.querySelectorAll('.ln:not(.tot)');
      counter.textContent = '0';
      scanStage.classList.add('is-armed');
      onceVisible(scanStage, .45, function () {
        var beam = paper.querySelector('.scan-beam');
        var total = 1700;
        scanStage.classList.remove('is-armed');
        scanStage.classList.add('is-reading');
        beam.style.setProperty('--beam-end', paper.offsetHeight + 'px');
        beam.style.animation = 'beam ' + total + 'ms linear both';
        lines.forEach(function (ln, i) {
          setTimeout(function () {
            ln.classList.add('is-read');
            counter.textContent = String(i + 1);
          }, 250 + (i + 1) * (total - 400) / lines.length);
        });
        setTimeout(function () {
          scanStage.classList.remove('is-reading');
          lines.forEach(function (ln, i) { setTimeout(function () { ln.classList.remove('is-read'); }, 900 + i * 40); });
        }, total + 200);
      });
    }

    // Saldo: de −15,16 € a 0,00 € y el sello.
    var peace = document.querySelector('[data-peace]');
    if (animate && peace) {
      var zero = peace.querySelector('[data-countdown]');
      var stamp = peace.querySelector('.stamp-peace');
      var from = parseFloat(zero.getAttribute('data-from'));
      zero.textContent = money(from);
      stamp.style.opacity = '0';
      onceVisible(peace, .6, function () {
        setTimeout(function () {
          tween(1300, function (k) { zero.textContent = money(from * (1 - k)); }, function () {
            zero.textContent = money(0);
            stamp.style.opacity = '';
            stamp.classList.add('is-landing');
          });
        }, 300);
      });
    }

    // Mes: las barras crecen y el total sube.
    var month = document.querySelector('[data-month]');
    if (animate && month) {
      var big = month.querySelector('[data-countup]');
      var target = parseFloat(big.getAttribute('data-countup'));
      month.classList.add('is-armed');
      big.textContent = money(0);
      onceVisible(month, .5, function () {
        month.classList.remove('is-armed');
        tween(1100, function (k) { big.textContent = money(target * k); });
      });
    }

    // Por dentro: pestañas con teclado y avance solo mientras se ve.
    var tour = document.querySelector('.tour');
    var tabs = tour ? Array.prototype.slice.call(tour.querySelectorAll('[role="tab"]')) : [];
    if (tabs.length) {
      var current = 0, userTook = false;
      var select = function (i, focus) {
        var prev = current;
        current = (i + tabs.length) % tabs.length;
        if (prev !== current) {
          // La pantalla que sale se queda opaca debajo mientras entra la nueva.
          var old = document.getElementById(tabs[prev].getAttribute('aria-controls'));
          old.classList.add('was-active');
          setTimeout(function () { old.classList.remove('was-active'); }, 600);
        }
        tabs.forEach(function (t, j) {
          var on = j === current;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          panel.classList.toggle('is-active', on);
          if (on) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
        });
        if (focus) tabs[current].focus();
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { userTook = true; tour.classList.remove('is-playing'); select(i); });
        t.addEventListener('keydown', function (e) {
          var next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
          if (e.key === 'Home') next = -current; else if (e.key === 'End') next = tabs.length - 1 - current;
          if (next === undefined) return;
          e.preventDefault(); userTook = true; tour.classList.remove('is-playing'); select(current + next, true);
        });
        t.querySelector('.tour-progress').addEventListener('animationend', function () {
          if (tour.classList.contains('is-playing')) select(current + 1);
        });
      });
      if (animate) {
        var stage = tour.querySelector('[data-tour]');
        stage.addEventListener('pointerenter', function () { tour.classList.add('is-paused'); });
        stage.addEventListener('pointerleave', function () { tour.classList.remove('is-paused'); });
        stage.addEventListener('focusin', function () { tour.classList.add('is-paused'); });
        stage.addEventListener('focusout', function () { tour.classList.remove('is-paused'); });
        new IntersectionObserver(function (entries) {
          tour.classList.toggle('is-playing', entries[0].isIntersecting && !userTook);
        }, { threshold: .4 }).observe(stage);
      }
    }
  }
})();
