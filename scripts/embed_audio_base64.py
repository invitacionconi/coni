import base64
from pathlib import Path
import re

BASE_DIR = Path(__file__).resolve().parents[1]
AUDIO_PATH = BASE_DIR / "assets" / "img" / "cancionfondo.mp3"
TARGETS = [
    BASE_DIR / "index.html",
    BASE_DIR / "index-inline.html",
]
AUDIO_SOURCE_PATTERN = re.compile(
    r'<source src="(?:assets/img/cancionfondo\.mp3|data:audio/mpeg;base64,[A-Za-z0-9+/=]+)" type="audio/mpeg">'
)

def main() -> None:
    if not AUDIO_PATH.exists():
        raise SystemExit(f"No se encontró el MP3: {AUDIO_PATH}")

    audio_b64 = base64.b64encode(AUDIO_PATH.read_bytes()).decode("ascii")

    for target in TARGETS:
        if not target.exists():
            continue

        html = target.read_text(encoding="utf-8")
        count = len(AUDIO_SOURCE_PATTERN.findall(html))
        if count == 0:
            raise SystemExit(f"No se encontró la referencia al audio en {target.name}.")
        if count > 1:
            raise SystemExit(f"Se encontraron {count} referencias al audio en {target.name}; se esperaba 1.")

        embedded_source = f'<source src="data:audio/mpeg;base64,{audio_b64}" type="audio/mpeg">'
        target.write_text(AUDIO_SOURCE_PATTERN.sub(embedded_source, html, count=1), encoding="utf-8")
        print(f"OK: {target.name} actualizado ({len(audio_b64)} chars Base64).")


if __name__ == "__main__":
    main()
