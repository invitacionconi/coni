import base64
from pathlib import Path
import re

BASE_DIR = Path(__file__).resolve().parent.parent
CSS_PATH = BASE_DIR / "assets" / "css" / "styles.css"
JS_PATH = BASE_DIR / "assets" / "js" / "app.js"
TEMPLATE_PATH = BASE_DIR / "index.html"
OUTPUT_PATH = BASE_DIR / "index-inline.html"
IMG_DIR = BASE_DIR / "assets" / "img"
AUDIO_PATH = IMG_DIR / "cancionfondo.mp3"
AUDIO_SOURCE_PATTERN = re.compile(
    r'<source src="(?:assets/img/cancionfondo\.mp3|data:audio/mpeg;base64,[A-Za-z0-9+/=]+)" type="audio/mpeg">'
)

IMAGE_FILES = [
    "carrousel1.jpeg",
    "carrousel2.jpeg",
    "carrousel3.jpeg",
    "carrousel4.jpeg",
    "carrousel5.jpeg",
    "carrousel6.jpeg",
    "carrusel1.png",
    "globo1.png",
    "caballito1.png",
    "distance_248dp_E3C6BB_FILL0_wght700_GRAD200_opsz48.png",
    "565d99c78ae25e6054a9296be75fc077-removebg-preview.png",
]

EXT_TO_MIME = {
    "jpg": "image/jpeg",
    "jpeg": "image/jpeg",
    "png": "image/png",
    "webp": "image/webp",
}


def encode_image(path: Path) -> str:
    if not path.exists():
        raise FileNotFoundError(f"Imagen no encontrada: {path}")
    suffix = path.suffix.lower().lstrip(".")
    mime = EXT_TO_MIME.get(suffix, "application/octet-stream")
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{data}"


def replace_image_refs(text: str, mapping: dict[str, str]) -> str:
    for filename, uri in mapping.items():
        text = text.replace(f"../img/{filename}", uri)
        text = text.replace(f"assets/img/{filename}", uri)
    return text


def replace_audio_ref(text: str) -> str:
    if not AUDIO_PATH.exists():
        raise FileNotFoundError(f"Audio no encontrado: {AUDIO_PATH}")

    count = len(AUDIO_SOURCE_PATTERN.findall(text))
    if count != 1:
        raise ValueError(f"Se esperaba una referencia al audio en la plantilla, se encontraron {count}.")

    audio_data = base64.b64encode(AUDIO_PATH.read_bytes()).decode("ascii")
    embedded_source = f'<source src="data:audio/mpeg;base64,{audio_data}" type="audio/mpeg">'
    return AUDIO_SOURCE_PATTERN.sub(embedded_source, text, count=1)


def main() -> None:
    css = CSS_PATH.read_text(encoding="utf-8")
    js = JS_PATH.read_text(encoding="utf-8")
    template = TEMPLATE_PATH.read_text(encoding="utf-8")

    image_map = {name: encode_image(IMG_DIR / name) for name in IMAGE_FILES}

    css = replace_image_refs(css, image_map)
    html = replace_image_refs(template, image_map)
    html = replace_audio_ref(html)

    html = html.replace(
        "  <link rel=\"stylesheet\" href=\"assets/css/styles.css\" />",
        f"  <style>\n{css}\n  </style>",
    )
    html = html.replace(
        "  <script src=\"assets/js/app.js\" defer></script>",
        f"  <script>\n{js}\n  </script>",
    )

    OUTPUT_PATH.write_text(html, encoding="utf-8")
    print(f"Archivo generado en {OUTPUT_PATH}")

if __name__ == "__main__":
    main()
