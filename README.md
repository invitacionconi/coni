# Invitación digital de Constanza

Sitio web estático para compartir la invitación al primer cumpleaños de Constanza. Incluye una bienvenida floral, detalles del evento, cuenta regresiva, carrusel de fotos, música y confirmación por WhatsApp.

## Contenido

- Pantalla de bienvenida con tipografía Sacramento y fondo floral.
- Fecha y horario del cumpleaños: 5 de diciembre de 2026, de 16:30 a 19:00.
- Cuenta regresiva al evento.
- Carrusel de fotos con avance automático y controles.
- Música de fondo con controles para activar y silenciar.
- Dirección del evento y enlace para confirmar por WhatsApp.
- Diseño adaptable a pantallas móviles.

## Requisitos

- Python 3.9 o posterior para generar el HTML portátil.
- No se necesitan paquetes externos ni herramientas de compilación.
- Se necesita conexión a internet para descargar las tipografías de Google Fonts. El resto de los recursos del archivo portátil se incluye en el propio HTML.

## Ejecutar localmente

Desde la carpeta del proyecto, inicia un servidor local:

```bash
python -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000) en el navegador. Para ver los cambios realizados en los archivos fuente, recarga la página.

## Generar el HTML portátil

Ejecuta:

```bash
python scripts/build_inline.py
```

El generador produce un único archivo: `index-inline.html`. Combina el HTML de `index.html` con los estilos y el JavaScript, e incrusta las imágenes configuradas y `assets/img/cancionfondo.mp3`. El resultado puede compartirse como un archivo HTML sin la carpeta `assets`.

Las tipografías se cargan desde Google Fonts, por lo que su descarga sí requiere conexión a internet. Si agregas una imagen nueva, actualiza `IMAGE_FILES` en `scripts/build_inline.py` para incluirla en el archivo portátil.

## Estructura del proyecto

```text
.
├── index.html                 # HTML fuente de la invitación
├── index-inline.html          # HTML portátil generado
├── assets/
│   ├── css/styles.css         # Estilos y diseño adaptable
│   ├── js/app.js              # Cuenta regresiva, carrusel y audio
│   └── img/                   # Fotos, decoraciones y música
├── scripts/
│   ├── build_inline.py        # Genera index-inline.html
│   └── embed_audio_base64.py  # Incrusta el audio en los HTML existentes
└── README.md
```

## Actualizar la invitación

- **Texto, horario y secciones:** edita `index.html`.
- **Fecha de la cuenta regresiva:** actualiza `eventDate` en `assets/js/app.js`. También actualiza el texto visible de la fecha en `index.html`.
- **Fotos:** reemplaza los archivos del carrusel en `assets/img/` y conserva sus nombres, o cambia las referencias en `index.html`. Si agregas archivos con nombres nuevos, añádelos a `IMAGE_FILES` en `scripts/build_inline.py`.
- **Fondo floral, colores y tipografías:** revisa las reglas de bienvenida y las variables de color en `assets/css/styles.css`; la selección de tipografías de Google está en el `<head>` de `index.html`.
- **Audio:** reemplaza `assets/img/cancionfondo.mp3`. El generador lo incluirá al volver a ejecutarse.
- **Confirmación por WhatsApp:** edita el enlace `wa.me` de la sección de ubicación en `index.html`.

Después de cambiar los archivos fuente, ejecuta de nuevo `python scripts/build_inline.py` para actualizar `index-inline.html`.

El script opcional `python scripts/embed_audio_base64.py` incrusta el audio en `index.html` y `index-inline.html` existentes. Normalmente no hace falta ejecutarlo por separado: `build_inline.py` ya lo incluye al generar la versión portátil.

## Probar en móvil

Abre `index-inline.html` en el teléfono para comprobar la versión portátil. Verifica la bienvenida floral, el botón de entrada, el carrusel, la cuenta regresiva y los controles de audio. El audio comienza después de tocar **Ver invitación**, ya que los navegadores móviles requieren una interacción del usuario.

## Paleta de colores

| Variable CSS | Color | Uso |
|---|---|---|
| `--color-blush` | `#E3C6BB` | Rosa cálido |
| `--color-terracotta` | `#B08677` | Botones y acentos |
| `--color-brown` | `#895F4D` | Contraste |
| `--color-cream` | `#F7E9E0` | Fondo claro |
| `--color-rose` | `#CE9F97` | Acento rosado |
| `--color-taupe` | `#AD9F96` | Neutro |
| `--color-berry` | `#A86266` | Acento intenso |
| `--color-dusty-rose` | `#C6898E` | Rosa suave |
| `--color-sand` | `#CFAE99` | Fondo cálido |
| `--color-beige` | `#F2E4D2` | Fondo suave |
