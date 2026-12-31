"""Inserta iconos locales en los SVG para que funcionen como imágenes autónomas."""
import base64
from pathlib import Path
import re

root = Path(__file__).resolve().parent
for name in ("jagobot-arquitectura", "jagobot-flujo-n8n"):
    template = (root / f"{name}.template.svg").read_text(encoding="utf-8")

    def embed(match):
        path = match.group(1)
        data = (root / path).read_bytes()
        if path.endswith("n8n.svg"):
            data = data.replace(b"<svg ", b'<svg fill="#ea4b71" ', 1)
        elif path.endswith("telegram.svg"):
            data = data.replace(b"<svg ", b'<svg fill="#29a5dd" ', 1)
        encoded = base64.b64encode(data).decode("ascii")
        return f'href="data:image/svg+xml;base64,{encoded}"'

    result = re.sub(r'href="(aws-icons/[^"]+\.svg)"', embed, template)
    (root / f"{name}.svg").write_text(result, encoding="utf-8")
