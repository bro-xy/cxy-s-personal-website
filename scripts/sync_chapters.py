"""Rebuild the offline projects, about, and contact chapters after next build."""
from pathlib import Path
import copy
import json
import shutil
from urllib.parse import urlsplit, parse_qs

from bs4 import BeautifulSoup

site = Path(__file__).resolve().parent.parent
book = site.parent / "个人网站风格重构"
web = site / ".next/server/app"
public = site / "public"
chapters = ["projects", "about", "contact"]
groups = {
    "video-works": "视频作品",
    "project-development": "独立开发",
    "wechat-operations": "公众号",
    "project-testing": "企业项目",
}

def parse(path):
    return BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")


def sync(source, dest):
    dest.parent.mkdir(exist_ok=True, parents=True)
    if not dest.exists() or source.read_bytes() != dest.read_bytes():
        shutil.copyfile(source, dest)


def local(url):
    if url.startswith("/_next/image?"):
        url = parse_qs(urlsplit(url).query)["url"][0]
    if url.startswith("/images/"):
        asset = Path(url.lstrip("/"))
        dest = book / "chapter-assets" / asset
        src = public / asset
        if not dest.exists() and dest.with_suffix(".webp").exists():
            dest = dest.with_suffix(".webp")
        else:
            sync(src, dest)
        return dest.relative_to(book).as_posix()
    if url.startswith("/"):
        path = urlsplit(url)
        return (path.path.strip("/") or "index") + ".html" + ("#" + path.fragment if path.fragment else "")
    return url


def part(src, selector):
    root = copy.deepcopy(src.select_one(selector))
    assert root, selector
    for node in [root, *root.find_all(True)]:
        if node.name == "img":
            for att in ("srcset", "sizes", "data-nimg", "fetchpriority"):
                node.attrs.pop(att, None)
            if not node.find_parent(class_="press-cover"):
                node.attrs.pop("style", None)
        if node.name == "journal-scene":
            node["preview"] = ""
            if "data-album" in node.attrs:
                photos = json.loads(node["data-album"])
                for photo in photos:
                    photo["src"] = local(photo["src"])
                node["data-album"] = json.dumps(photos, ensure_ascii=False, separators=(",", ":"))
        if "site-reveal" in node.get("class", []):
            node.attrs.pop("style", None)
        for attr in ("src", "href"):
            if node.has_attr(attr):
                node[attr] = local(node[attr])
    return root


def render(slug):
    src = parse(web / (slug + ".html"))
    doc = parse(book / (slug + ".html"))
    if not doc.select_one('link[href="trail/folio.css"]'):
        doc.head.append(doc.new_tag("link", rel="stylesheet", href="trail/folio.css"))
    doc.select_one("header.route-chapter").replace_with(part(src, "header.route-chapter"))
    if slug == "projects":
        ridge = doc.main.find("ridge-ambient").extract()
        header = doc.main.select_one("header.route-chapter").extract()
        filters = doc.select_one(".field-filter").extract()
        filters.select_one('[value="视频作品"]').string = "微课与动画"
        filters.select_one('[value="独立开发"]').string = "小程序"
        filters.select_one('[value="企业项目"]').string = "软件测试"
        filters.append(filters.select_one('[value="企业项目"]').extract())
        doc.main.clear()
        for item in (ridge, header, filters):
            doc.main.append(item)
        for key, title in groups.items():
            section = part(src, "#" + key)
            section["data-group"] = title
            doc.main.append(section)
        doc.main.append(part(src, "dialog.art-viewer"))
        doc.main.append(part(src, ".chapter-pass"))
        if not doc.select_one('script[src="journal/folio.js"]'):
            doc.body.append(doc.new_tag("script", src="journal/folio.js", defer=""))
        assert len(doc.select(".press-cover img[style]")) == 5
        assert len(doc.select(".poetry-stage a")) == 9
        assert len(doc.select(".teaching li")) == 3
    if slug == "about":
        ridge = doc.main.find("ridge-ambient").extract()
        header = doc.main.select_one("header.route-chapter").extract()
        album = doc.main.select_one(".album").extract()
        doc.main.clear()
        doc.main.append(ridge)
        doc.main.append(header)
        intro = doc.new_tag("div", attrs={"class": "field-body"})
        intro.append(part(src, "#strengths"))
        doc.main.append(intro)
        for key in ("skills", "journey", "internships", "honors"):
            doc.main.append(part(src, "#" + key))
        gallery = doc.new_tag("div", attrs={"class":"field-body"})
        gallery.append(album)
        doc.main.append(gallery)
        doc.main.append(part(src, ".chapter-pass"))
        assert len(doc.select(".ability-plot circle")) == 5
        assert doc.select_one(".radar-area path")["d"].startswith("M280.00,132.80")
    if slug == "contact":
        assert "写邮件给" not in doc.select_one(".direct-contact").get_text()
    for n in doc.select("[src],[href]"):
        url = urlsplit(n.get("href", n.get("src", "")))
        if not url.scheme and url.path:
            assert (book / url.path).is_file(), url.path
    html = str(doc)
    for key in ("viewBox", "textAnchor", "dominantBaseline", "preserveAspectRatio"):
        html = html.replace(" " + key.lower() + "=", " " + key + "=")
    assert "/_next/" not in html
    return html


if __name__ == "__main__":
    for file in ("trail/edition.css", "trail/stories.css", "journal/scenes.js", "journal/folio.js"):
        sync(public / file, book / file)
    sync(public / "images/competition/poet.webp", book / "chapter-assets/images/competition/poet.webp")
    css = book / "trail/folio.css"
    css.write_text((public / "trail/folio.css").read_text(encoding="utf-8").replace("../images/", "../chapter-assets/images/"), encoding="utf-8")
    pages = {slug: render(slug) for slug in chapters}
    for slug, html in pages.items():
        (book / (slug + ".html")).write_text(html, encoding="utf-8")
        print(slug, "verified")
