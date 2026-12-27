# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adultos de 18 a 50 años, aproximadamente, que comparten gastos con otras personas: pisos compartidos, viajes y escapadas, parejas, cenas y planes con amigos, y quien quiere ver en qué se le va el dinero sin apuntarlo a mano. Llegan a la web desde redes (TikTok, Instagram), enlaces compartidos por amigos o mensajes de reclutamiento de testers, casi siempre desde el móvil.

En esta web su tarea es entender qué es Tique en segundos y apuntarse a la lista de espera (y, si tienen Android, a la prueba cerrada antes del lanzamiento). Tras el lanzamiento, descargarla.

## Product Purpose

Tique es una app de gastos para iPhone y Android: haces una foto al tique, la IA lo lee (comercio, fecha, líneas, total) y tú confirmas. Los gastos se pueden repartir en grupos con amigos, y Tique lleva quién ha pagado qué y quién debe a quién, para saldar con un toque. También muestra el gasto por día, semana y mes, por categorías, y metas de ahorro.

Esta web (`tiqueapp.vercel.app`) es la landing del lanzamiento (primero en iPhone, fecha sin anunciar: la web dice «muy pronto») y aloja las páginas legales (`privacidad/`, `terminos/`) y la página de invitación a grupos (`unirse/`). El éxito ahora es: altas en la lista de espera y testers de Android.

## Positioning

Ninguna otra app junta «haces una foto y está apuntado» con «las cuentas con tus amigos se llevan solas», sin conectar el banco.

- Splitwise y Tricount reparten gastos, pero todo se escribe a mano y no te dicen en qué se te va el dinero a ti.
- Fintonic pide acceso al banco, tiene aire serio de banca y no sirve para repartir con amigos.
- Monefy y las apps de apuntar son registro manual, sin nada social.

Pilares de mensaje: cero esfuerzo · cuentas claras, amistades intactas (el diferencial) · tu dinero sin sermones.

## Operating Context

- La mayoría de visitas llegan en móvil desde redes o desde un enlace en WhatsApp; la imagen para compartir (`assets/og.png`) importa.
- Mientras `LAUNCHED = false` en `assets/landing.js`, la página muestra el formulario de lista de espera; el día del lanzamiento se cambia al botón de la App Store (el de Google Play se oculta mientras no tenga URL).
- `?movil=android` en la URL preselecciona Android para el reclutamiento de testers.

## Capabilities and Constraints

- Sitio estático HTML + CSS + un JS pequeño, sin framework. Se publica en Vercel al hacer push a `main`; todo lo que hay en el repo se sirve.
- El formulario escribe en la tabla `waitlist` de Supabase con la clave pública (solo insertar). Un correo repetido devuelve 409 y se trata como éxito, para no revelar quién está en la lista.
- Todo el texto en español de España. Cifras con coma decimal y € detrás con espacio: `12,40 €`.
- Siempre «tique», nunca «ticket», en textos en español.
- Gratis, con anuncios discretos. No hay planes de pago.

## Brand Commitments

Fuente de verdad: `Cont-App/docs/superpowers/specs/2026-11-29-brand-identity-design.md` y el código de la app (`lib/app/theme/`).

**Fijos (decisión de Álvaro, 2026-12-15): logo, colores y letras no se cambian.** Lo que sí puede cambiar es cómo se usan: composición, jerarquía, imágenes y detalles.

- Logo: «tique» en minúsculas, Bricolage Grotesque 800, la «ı» sin punto con una barra azul inclinada −20°. Seis versiones aprobadas; no se recolorea, estira, gira ni lleva sombra o degradado.
- Colores: hueso `#F4F3F0`, noche `#0C0C0D`, grafito `#1A1A1C`, grafito 80 `#464546`, piedra `#B3B0A8`, superficie `#E4E2DE`, azul `#8FA8FF`, azul claro `#C7D3FF`, verde `#5BD28E`, coral `#FF8A7A`. Azul, verde y coral son solo rellenos, nunca color de texto o icono; encima de ellos va noche. Enlaces con negrita y subrayado, no con color.
- Letras: Bricolage Grotesque 800 (titulares), Geist 400/600 (texto), Geist 500 en mayúsculas para etiquetas, Geist Mono 500 tabular para todas las cifras de dinero.
- Espaciado: 4 · 8 · 12 · 16 · 24 · 32.
- Voz: siempre de tú, frases cortas, sin sermones sobre el dinero ni tono de gurú. En la app, clara; en redes y marketing, con chispa («Ese amigo que "luego te hago un Bizum" desde 2023»).
- Eslogan: «Tus gastos, claros como un tique.»

## Evidence on Hand

- Capturas reales de la app con datos de una cuenta de demostración ficticia (Sara, grupo «Piso Lavapiés»): `assets/capturas/` (`grupo`, `escaneo`, `deudas`, `gastos`, en .webp 590 × 1212).
- Imagen para compartir: `assets/og.png`. Favicon: `assets/favicon.svg`.
- Logos de la marca: `Cont-App/assets/branding/logo/`.
- **No hay** usuarios, opiniones, cifras de uso, prensa ni premios todavía. No se inventan testimonios, valoraciones ni números de descargas.

## Product Principles

1. Cero esfuerzo antes que funciones: lo primero que se entiende es «una foto y está apuntado».
2. Lo social es el diferencial: repartir con amigos y «estáis en paz» por delante de la contabilidad personal.
3. Sin sermones: nunca juzgar a nadie por gastar ni prometer hacerte rico.
4. Sin banco: no se pide ni se insinúa acceso a cuentas bancarias.
5. Honestidad prelanzamiento: no fingir tracción que aún no existe.

## Accessibility & Inclusion

Contraste según las reglas de la marca (texto noche sobre claro, hueso sobre oscuro; los acentos nunca como texto). Formulario usable con teclado y lector de pantalla, con mensajes de error en texto.
