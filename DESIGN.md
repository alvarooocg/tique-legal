---
name: Tique
description: "Tus gastos, claros como un tique." Landing de lanzamiento: un montón de tiques sobre la mesa.
colors:
  hueso: "#F4F3F0"
  noche: "#0C0C0D"
  grafito: "#1A1A1C"
  grafito80: "#464546"
  piedra: "#B3B0A8"
  superficie: "#E4E2DE"
  azul: "#8FA8FF"
  verde: "#5BD28E"
  coral: "#FF8A7A"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Geist, sans-serif"
    fontSize: "clamp(36px, 3.9vw, 58px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, Geist, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 60px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  closing:
    fontFamily: "Bricolage Grotesque, Geist, sans-serif"
    fontSize: "clamp(40px, 5.6vw, 84px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Geist, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  stamp:
    fontFamily: "Bricolage Grotesque, Geist, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
  slip:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  slip-meta:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1.55
  figure:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "clamp(52px, 5vw, 72px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.05em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  phone: "38px"
  screen: "29px"
  avatar: "50%"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  gutter: "clamp(20px, 5.5vw, 80px)"
components:
  button-primary:
    backgroundColor: "{colors.azul}"
    textColor: "{colors.noche}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "52px"
  button-quiet:
    backgroundColor: "{colors.noche}"
    textColor: "{colors.hueso}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "52px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.noche}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
  chip-hover:
    backgroundColor: "{colors.superficie}"
  chip-selected:
    backgroundColor: "{colors.azul}"
    textColor: "{colors.noche}"
  input-email:
    backgroundColor: "transparent"
    textColor: "{colors.noche}"
    typography: "{typography.slip}"
    rounded: "{rounded.none}"
    padding: "10px 0"
  slip:
    backgroundColor: "{colors.hueso}"
    textColor: "{colors.noche}"
    typography: "{typography.slip}"
    rounded: "{rounded.none}"
    padding: "25px 22px 27px"
  stamp:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.noche}"
    typography: "{typography.stamp}"
    rounded: "{rounded.none}"
    padding: "9px 16px 10px"
  shares:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.noche}"
    padding: "10px 12px"
  share-owed:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.noche}"
    padding: "5px 12px"
  phone-frame:
    backgroundColor: "{colors.grafito}"
    rounded: "{rounded.phone}"
    padding: "10px"
  dock:
    backgroundColor: "{colors.azul}"
    textColor: "{colors.noche}"
    rounded: "{rounded.none}"
    height: "52px"
---

# Design System: Tique

<!-- Registrado tras la construcción de la landing (index.html + assets/landing.css), 2026-12-15. Las páginas legales (privacidad/, terminos/, unirse/) todavía usan assets/tique.css y no han adoptado este sistema. -->

## Overview

**Creative North Star: "La mesa de los tiques"**

Tique se llama como un tique, así que la página es un montón de tiques de verdad sobre una mesa de noche, y el de delante ya está repartido entre amigos. El fondo es noche; encima caen tiras de papel térmico en hueso, con los bordes rasgados en zigzag, rayas discontinuas entre bloques y cada línea y cada importe en Geist Mono tabular. Lo poco que grita va en Bricolage Grotesque 800: los titulares, el «Estás dentro.» y los sellos.

El mundo rechaza la plantilla de su categoría: titular + maqueta de móvil + tarjetas de funciones. No hay tarjetas redondeadas, ni pasos numerados, ni etiquetas encima de los titulares. Las capturas reales de la app aparecen, pero dentro de un marco de móvil de grafito y siempre al lado de un tique en papel que cuenta lo mismo con letra de caja. El color de acento no decora: azul es la acción, verde es el sello de que las cuentas están hechas, coral es lo que debes.

Hasta el formulario es un tique: un tique en blanco con su cabecera de caja («LISTA DE ESPERA · SALE EL 22·12»), donde se elige el móvil, se escribe el correo sobre una raya y se pulsa «Apúntame». Al terminar se imprime un tique con el sello «Apuntado».

**Key Characteristics:**
- Fondo noche; todo el contenido explicativo vive en tiras de papel hueso con bordes rasgados.
- Cifras y líneas de tique en Geist Mono 500 tabular, con coma decimal y € detrás.
- Esquinas a cero en todo lo que es papel, botón o campo; las únicas curvas son el marco del móvil y los avatares.
- Tres acentos que solo rellenan (azul, verde, coral) y siempre llevan noche encima.
- Sellos verdes inclinados −20°, el mismo ángulo que la barra del logo.
- Papeles girados unos grados, nunca alineados en rejilla de tarjetas.

## Colors

Una mesa casi negra, papel color hueso y tres tintas que solo se usan como relleno.

### Primary
- **Azul acción** (#8FA8FF): relleno del botón principal, del chip elegido, de la barra fija del móvil, de la barra del logo y de la selección de texto. También el anillo de foco sobre fondo oscuro.

### Secondary
- **Verde sello** (#5BD28E): solo los sellos «Repartido», «Estáis en paz» y «Apuntado». Significa «cuentas hechas».

### Tertiary
- **Coral deuda** (#FF8A7A): la fila de quien debe («Tú, le debes», «ANTES −15,16 €»), la raya bajo un correo inválido y el cuadradito de los mensajes de error.

### Neutral
- **Noche** (#0C0C0D): la mesa (fondo de página) y la tinta de todo lo que va sobre papel o sobre un acento.
- **Grafito** (#1A1A1C): marco de los móviles y fondo del pie.
- **Grafito 80** (#464546): texto secundario sobre papel (metadatos, pistas, consentimiento, respuestas del FAQ) y rayas discontinuas dentro del papel.
- **Piedra** (#B3B0A8): texto secundario sobre la mesa (entradillas, pies de ejemplo, navegación) y rayas discontinuas sobre noche.
- **Superficie** (#E4E2DE): bloque del reparto dentro del tique y fondo del chip al pasar el ratón.
- **Hueso** (#F4F3F0): el papel de los tiques y el texto principal sobre noche.

### Named Rules
**The Solo Relleno Rule.** Azul, verde y coral nunca son color de texto, borde de texto ni icono; cuando aparecen, son un fondo y lo que va encima es noche.

**The Dos Tintas Rule.** Sobre la mesa el texto es hueso o piedra; sobre el papel es noche o grafito 80. No hay otra combinación de texto.

## Typography

**Display Font:** Bricolage Grotesque 800 (con Geist de respaldo), solo para lo que grita: titulares, el «Estás dentro.» y los sellos.
**Body Font:** Geist 400/600 (system-ui de respaldo), con cifras tabulares activadas en todo el documento.
**Mono Font:** Geist Mono 500 (ui-monospace de respaldo), la letra de caja: todas las líneas de tique, todos los importes, el campo de correo y los pies de captura.

### Hierarchy
- **Display** (800, clamp(36px, 3.9vw, 58px), 1.02, −0.02em, máx. 17ch): el titular de portada.
- **Headline** (800, clamp(34px, 4.4vw, 60px), 1.02, −0.02em): titulares de sección. El cierre sube a clamp(40px, 5.6vw, 84px) en 12ch; el titular dentro del tique de Android baja a clamp(30px, 3.6vw, 48px).
- **Title** (800, 34px, 1.05): «Estás dentro.» en el tique impreso.
- **Lede / Body** (400, 17–20px, 1.55, 34–36ch): entradillas en piedra sobre noche; cuerpo a 17px.
- **Label** (Geist 600, 15px, 1.3): preguntas del formulario, chips, botones (17px en botón) y preguntas del FAQ.
- **Slip** (Geist Mono 500, 13.5px, 1.55, −0.01em): líneas del tique; el nombre del comercio a 15px con +0.06em y centrado; metadatos a 11.5px en grafito 80; total a 17px.
- **Figure** (Geist Mono 500, clamp(52px, 5vw, 72px), −0.05em): la cifra grande («0,00 €»); el total del mes a clamp(34px, 3.4vw, 46px).

### Named Rules
**The Letra de Caja Rule.** Toda cifra de dinero y toda línea de tique va en Geist Mono tabular, en mayúsculas cuando es texto de caja, con coma decimal y « €» detrás.

**The Pocos Gritos Rule.** Bricolage 800 se reserva para titulares, el título de confirmación y los sellos; nunca para texto corrido, botones ni etiquetas.

## Layout

Secciones de ancho máximo 1600px centradas, con margen lateral fluido (clamp(20px, 5.5vw, 80px)) y relleno vertical clamp(56–64px, 8–9vw, 120–128px). Cada sección es una rejilla de dos columnas asimétricas (texto + escena de papeles: 560px/1fr en la portada, 1fr/1.3fr en «Una foto», 1fr/1.5fr en el FAQ, 1fr/480px en el cierre) con hueco clamp(32px, 5–6vw, 96px).

Las escenas colocan los papeles con posición absoluta y giros pequeños (−8°, 6°, −1.5°, −4°, 3°, 2°, −2°, −1°, 1°): el montón tiene altura mínima de 640px. Dentro del papel las líneas son filas flex de extremo a extremo (concepto a la izquierda, importe a la derecha).

Un único punto de ruptura a 860px: todo pasa a una columna, el montón baja a 430px de alto y el tique de delante enseña solo total y reparto, los dos móviles de «Estáis en paz» se convierten en carrusel con scroll-snap, y aparece una barra fija «Apúntate · sale el 22» en la parte baja cuando el formulario queda lejos. La escala de la marca es 4 · 8 · 12 · 16 · 24 · 32.

## Elevation & Depth

La profundidad es física: papel sobre una mesa. Los tiques llevan una sombra de caída amplia y oscura; como el papel está recortado con máscara, la sombra se aplica con `filter: drop-shadow` en el propio papel o en su contenedor. Los sellos tienen una sombra corta y suave de tinta sobre papel. Nada más flota.

**Shadow Vocabulary**
- **Papel sobre la mesa** (`filter: drop-shadow(0 24px 40px rgba(0,0,0,.55))`): todos los tiques.
- **Móvil sobre la mesa** (`box-shadow: 0 30px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(244,243,240,.08) inset`): el marco de grafito de las capturas.
- **Sello** (`box-shadow: 0 6px 14px rgba(12,12,13,.18)`): los sellos verdes.
- **Barra fija** (`box-shadow: 0 10px 30px rgba(0,0,0,.4)`): la barra «Apúntate» del móvil.

### Named Rules
**The Sombra de Mesa Rule.** Solo proyecta sombra lo que está apoyado en la mesa (papel, móvil, sello, barra fija); los botones, chips y campos son planos.

## Shapes

Todo lo que es papel, botón, chip, campo o sello tiene esquinas a cero. El papel se reconoce por el borde superior e inferior rasgado en zigzag (dientes de 9px hechos con máscara de `conic-gradient`) y por las rayas discontinuas de 1.5px entre bloques. Las únicas curvas son el marco del móvil (38px, pantalla a 29px) y los avatares circulares de 22px con la inicial. El campo de correo no es una caja: es una raya inferior de 2px en noche que engorda a 3px con el foco. Los conectores entre escenas (la línea guía del escaneo, los pasos de «Estáis en paz») son rayas discontinuas en piedra.

### Named Rules
**The Borde Rasgado Rule.** Un bloque de contenido sobre la mesa es un tique con zigzag arriba y abajo, nunca una tarjeta con esquinas redondeadas o con borde.

## Components

### Buttons
Rectángulos llenos, directos, sin esquinas. **Principal:** relleno azul, texto noche en Geist 600 17px, alto mínimo 52px, relleno lateral 28px. Al pasar el ratón sube 2px (0.25s, cubic-bezier(.16, 1, .3, 1)); al pulsar vuelve a su sitio; desactivado al 60% de opacidad con cursor de progreso. **Tranquilo:** relleno noche, texto hueso (el botón de Google Play tras el lanzamiento). **Enlaces-botón** («¿Correo mal escrito?…», sugerencia de correo): sin fondo, Geist 600 14px, subrayados, en noche.

### Chips
La elección de móvil (iPhone / Android / Los dos): radios ocultos sobre etiquetas con borde de 1.5px en noche, alto 44px, Geist 600 15px. Ratón: fondo superficie. Elegido: relleno azul. Foco: contorno de 2px en noche separado 2px.

### Inputs
El correo se escribe sobre la raya del tique: sin caja, raya inferior de 2px en noche, Geist Mono 500 17px, marcador en grafito 80. Foco: raya de 3px. Error: franja coral de 4px bajo la raya y mensaje en texto noche Geist 600 14px precedido de un cuadradito coral de 9px. El consentimiento es una casilla de 22px con `accent-color` noche.

### Navigation
Cabecera sin fondo: logo a 34px a la izquierda, enlaces en piedra Geist 600 15px a la derecha (hueso al pasar el ratón); por debajo de 860px solo queda «Android». Pie sobre grafito con el logo pequeño (26px, barra en el color de las letras) y enlaces en hueso subrayados.

### Slip (componente firma)
El tique de papel: fondo hueso, texto noche en Geist Mono 500 13.5px, zigzag de 9px arriba y abajo, relleno 25px 22px 27px. Anatomía: cabecera de caja a dos lados o comercio centrado, metadatos en grafito 80, raya discontinua, líneas concepto–importe, raya, TOTAL. Aparece como factura en el montón, como formulario, como confirmación impresa, como balance, como resumen del mes, como aviso de Android y como FAQ («La letra pequeña»).

### Stamp
El sello verde: relleno verde, Bricolage 800 21px, texto noche, girado −20° (el ángulo de la barra del logo), sombra corta. Entra una vez con escala 1.6 → 1. Solo marca cuentas cerradas o un alta hecha.

### Shares (reparto)
Bloque superficie dentro del tique con una fila por persona: avatar circular noche con inicial en hueso, nombre, importe en mono. La fila de quien debe lleva relleno coral a sangre del bloque. Las filas entran de izquierda a derecha con `clip-path` al cargar.

### Phone frame
Captura real de la app dentro de un marco grafito de 38px de radio con 10px de borde, ligeramente girada y siempre acompañada de un pie en Geist Mono piedra o de un tique que cuenta lo mismo.

## Do's and Don'ts

### Do:
- **Do** poner el contenido explicativo en tiques de papel hueso (#F4F3F0) con borde rasgado de 9px sobre la mesa noche (#0C0C0D).
- **Do** escribir cada importe en Geist Mono 500 tabular con coma decimal y « €» detrás (`28,20 €`).
- **Do** usar azul (#8FA8FF) solo para la acción principal, el chip elegido, la barra fija y la barra del logo, con texto noche encima.
- **Do** reservar el sello verde (#5BD28E) a −20° para cuentas cerradas o altas hechas («Repartido», «Estáis en paz», «Apuntado»).
- **Do** marcar con coral (#FF8A7A) solo lo que se debe y los errores, siempre como relleno.
- **Do** girar los papeles entre −8° y 6° y darles la sombra de mesa (`drop-shadow(0 24px 40px rgba(0,0,0,.55))`).
- **Do** acompañar cada ejemplo con datos ficticios del pie «Ejemplo con datos inventados».
- **Do** mantener los enlaces del menú superior en el mismo orden en que aparecen las secciones al bajar por la página. Si se mueve o se añade una sección, se actualiza el menú.
- **Do** animar solo lo que cuenta cómo funciona Tique, una vez y con `cubic-bezier(.16, 1, .3, 1)`: al cargar, el montón cae (0.9s), el tique de delante se imprime de arriba abajo, salen las partes y entra el sello; al llegar a cada sección, la franja de escaneo recorre el tique, el saldo baja a 0,00 € y el tique del mes llena sus barras. El recorrido «Por dentro» avanza solo mientras se ve y se para al pasar el ratón, al enfocarlo o al pulsar una línea.
- **Do** respetar `prefers-reduced-motion`: con él, todo aparece en su estado final y el recorrido solo funde una pantalla con otra, sin avance automático.

### Don't:
- **Don't** usar azul, verde o coral como color de texto, de icono o de borde de texto.
- **Don't** redondear papeles, botones, chips ni campos; las únicas curvas son el marco del móvil (38px) y los avatares.
- **Don't** construir secciones con tarjetas de funciones, pasos numerados o etiquetas pequeñas encima de los titulares.
- **Don't** usar Bricolage Grotesque fuera de titulares, el título de confirmación y los sellos.
- **Don't** presentar capturas en una maqueta de móvil sola como héroe; el móvil siempre comparte escena con un tique.
- **Don't** inventar usuarios, opiniones, cifras de uso ni testimonios en ningún papel.
- **Don't** poner sombra a botones, chips o campos; solo a lo que está apoyado en la mesa.
