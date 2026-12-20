"""Render every page in the original student PDFs. Run only when lectures change.
Uses pypdfium2 and Pillow. No PDF is modified or split.
"""
from pathlib import Path
import hashlib
import json
import sys

import pypdfium2 as pdfium

base = Path(__file__).resolve().parents[1] / "book"
dest = base / "media" / "aiaa5032"
for key, lecture in json.loads((base / "slides.json").read_text()).items():
    if len(sys.argv) > 1 and key not in sys.argv[1:]:
        continue
    pdf = dest / lecture["file"]
    assert hashlib.sha256(pdf.read_bytes()).hexdigest() == lecture["sha256"]
    folder = dest / pdf.stem
    folder.mkdir(exist_ok=True)
    doc = pdfium.PdfDocument(pdf)
    assert len(doc) == lecture["count"]
    print(pdf.name, len(doc), flush=True)
    for index in range(len(doc)):
        page = doc[index]
        bitmap = page.render(scale=1600 / page.get_width(), rev_byteorder=True)
        bitmap.to_pil().save(folder / f"{index + 1:03d}.webp", "WEBP", quality=84, method=4)
        bitmap.close()
        page.close()
    doc.close()
