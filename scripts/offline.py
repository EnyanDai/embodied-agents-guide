"""Create a portable, static file:// edition. Run after the normal site build."""

from pathlib import Path
from urllib.parse import urlsplit, unquote
from zipfile import ZIP_DEFLATED, ZipFile
from posixpath import dirname, join, normpath
import re

dist = Path(__file__).resolve().parents[1] / "dist"
archive = dist / "embodied-agents-offline.zip"
skip = {archive.name, ".nojekyll", "404.html", "sitemap.xml", "assets/model.mjs"}
files = {p.relative_to(dist).as_posix(): p for p in dist.rglob("*") if p.is_file()}
expected = set(files) - skip


def local_link(match):
    """Resolve every directory link explicitly without an HTTP server."""
    target = match.group(1)
    url = urlsplit(target)
    if url.scheme or not url.path.endswith("/"):
        return match.group(0)
    return 'href="' + url._replace(path=url.path + "index.html").geturl() + '"'


def page(source):
    text = source.read_text("utf-8")
    text = re.sub(r'(assets/(?:app\.js|(?:style|reader)\.css))\?v=[a-f0-9]{10}"', r'\1"', text)
    text = re.sub(r'<a class="offline-book".+?</a>', "", text)
    text = re.sub(r'href="([^"]+)"', local_link, text)
    # Old shared chapter addresses must also redirect without an HTTP server.
    text = re.sub(r'content="0;url=([^"]+)"', lambda m: local_link(m).replace(
        'href="', 'content="0;url='), text)
    text = text.replace('<script type="module" src=', '<script defer src=')
    # Under file:// browsers may ignore download and replace the active lesson.
    # These PDFs are already in the archive. Open them separately instead.
    text = text.replace(' download>下载完整 PDF',
                        ' target="_blank" rel="noopener">打开完整 PDF')
    text = text.replace('>整讲 PDF <span>', '>整讲 PDF（联网）<span>')
    text = re.sub(r' download="[^"]+\.pdf"', '', text)
    return text


def ordinary_script(source):
    # A local file cannot import ES modules reliably. Both source files are
    # authored in this repo. Refuse new imports until the packaging is updated.
    code = source.read_text("utf-8")
    model = files["assets/model.mjs"].read_text("utf-8")
    model = model.replace("export function ", "function ")
    code, n = re.subn(r"^import \{[^}]+\} from './model\.mjs'\n", "", code, count=1)
    if n != 1 or re.search(r"^\s*(?:import|export)\b", model + "\n" + code, re.M):
        raise ValueError("Unexpected JS import in the offline package")
    return "(()=>{\n'use strict'\n" + model + "\n" + code + "\n})();\n"


with ZipFile(archive, "w", compression=ZIP_DEFLATED, compresslevel=6) as book:
    for name in sorted(expected):
        source = files[name]
        if name.endswith(".html"):
            text = page(source)
            for link in re.findall(r'(?:href|src|poster)="([^"]+)"', text):
                parts = urlsplit(link)
                if parts.scheme or not parts.path:
                    continue
                dest = normpath(join(dirname(name), unquote(parts.path)))
                if dest not in expected:
                    raise ValueError(f"Broken offline link in {name} → {link}")
            book.writestr(name, text)
        elif name == "assets/app.js":
            book.writestr(name, ordinary_script(source))
        else:
            book.write(source, name)

with ZipFile(archive) as book:
    if book.testzip() is not None or set(book.namelist()) != expected:
        raise ValueError("Invalid offline archive")
print(f"Offline edition ready, {archive.stat().st_size / 1048576:.1f} MiB.")
