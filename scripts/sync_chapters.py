"""Sync the shared content in the offline chapters after next build."""
from pathlib import Path
import base64
import copy
import json
import shutil
from urllib.parse import urlsplit, parse_qs

from bs4 import BeautifulSoup

site = Path(__file__).resolve().parent.parent
book = site.parent / "个人网站风格重构"
web = site / ".next/server/app"
public = site / "public"
chapters = ["testing", "projects", "about", "contact", "index", "ai", "activities"]
groups = {
    "video-works": "视频作品",
    "project-development": "独立开发",
    "wechat-operations": "公众号",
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
        for attr in ("src", "href", "data-original"):
            if node.has_attr(attr):
                node[attr] = local(node[attr])
    return root


def render(slug):
    src = parse(web / (slug + ".html"))
    template = "ai" if slug == "testing" else slug
    doc = parse(book / (template + ".html"))
    if slug in {"testing", "projects", "about", "index", "ai"}:
        doc.title.string = src.title.get_text()
        for old in doc.select('meta[name="description"]'):
            old.decompose()
        doc.head.append(part(src, 'meta[name="description"]'))
    for link in doc.header.select('a[href="ai.html"]'):
        if not link.parent.select_one('a[href="testing.html"]'):
            new = doc.new_tag("a", href="testing.html")
            new.string = "测试项目"
            link.insert_before(new)
        if slug == "testing":
            link.attrs.pop("aria-current", None)
            link.parent.select_one('a[href="testing.html"]')["aria-current"] = "page"
    assert len(doc.header.select('a[href="testing.html"]')) == 2
    doc.footer.replace_with(part(src, "footer.trail-end"))
    if not doc.select_one('link[href="trail/folio.css"]'):
        doc.head.append(doc.new_tag("link", rel="stylesheet", href="trail/folio.css"))
    if slug != "index":
        doc.select_one("header.route-chapter").replace_with(part(src, "header.route-chapter"))
    if slug == "testing":
        ridge = doc.main.find("ridge-ambient").extract()
        header = doc.main.select_one("header.route-chapter").extract()
        doc.main.clear()
        for item in (ridge, header, part(src, ".testing-book"), part(src, ".chapter-pass")):
            doc.main.append(item)
        for script in doc.select('script[src="journal/cases.js"]'):
            script.decompose()
        assert len(doc.select(".test-case")) == 2
    if slug == "index":
        for selector in (".wild-copy", ".wild-footer", "#journey-title", ".atlas-signs", ".atlas-paper"):
            doc.select_one(selector).replace_with(part(src, selector))
        work = part(src, "#current-work")
        work.find(recursive=False)["class"] = ["work-inner"]
        doc.select_one("#current-work").replace_with(work)
        assert len(doc.select('a[href="ai.html#notice"]')) >= 3
    if slug == "ai":
        doc.select_one(".project-book").replace_with(part(src, ".project-book"))
        assert len(doc.select("#notice .case-window img")) == len(doc.select("#notice [data-slide]")) == 5
        assert len(doc.select("shift-example input")) == 2
    if slug == "activities":
        for selector in (".field-shortcuts", "#activity-log", "#tutoring"):
            doc.select_one(selector).replace_with(part(src, selector))
        assert doc.select_one('#event-moon[data-year="2026"] time').get_text() == "2026.10"
        assert len(doc.select("#tutoring .feedback-chat img")) == len(src.select("#tutoring .feedback-chat img")) > 0
        for teaser in doc.select("#ai-projects"):
            teaser.decompose()
        assert not doc.select("#activity-log .field-track, #activity-log .field-leaf[hidden]")
    if slug == "projects":
        ridge = doc.main.find("ridge-ambient").extract()
        header = doc.main.select_one("header.route-chapter").extract()
        filters = doc.select_one(".field-filter").extract()
        filters.select_one('[value="视频作品"]').string = "微课与动画"
        filters.select_one('[value="独立开发"]').string = "小程序"
        for button in filters.select('[value="企业项目"]'):
            button.decompose()
        doc.main.clear()
        for item in (ridge, header, filters):
            doc.main.append(item)
        for key, title in groups.items():
            section = part(src, "#" + key)
            section["data-group"] = title
            doc.main.append(section)
        doc.main.append(part(src, ".testing-link"))
        doc.main.append(part(src, "dialog.art-viewer"))
        doc.main.append(part(src, ".chapter-pass"))
        if not doc.select_one('script[src="journal/folio.js"]'):
            doc.body.append(doc.new_tag("script", src="journal/folio.js", defer=""))
        assert len(doc.select(".account-screen img")) == 5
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
    # Every next-chapter label follows the same route as the home trail.
    passage = doc.main.select_one(".chapter-pass")
    passage.replace_with(part(src, ".chapter-pass"))
    if slug in {"testing", "ai"}:
        for old in doc.main.select(".field-return"):
            old.decompose()
        doc.main.select_one(".chapter-pass").insert_before(part(src, ".field-return"))
    if slug == "contact":
        assert "写邮件给" not in doc.select_one(".direct-contact").get_text()
    for attr in ("src", "href", "data-original"):
        for n in doc.select("[" + attr + "]"):
            url = urlsplit(n[attr])
            if not url.scheme and url.path and url.path not in {s + ".html" for s in chapters}:
                assert (book / url.path).is_file(), url.path
    html = str(doc)
    for key in ("viewBox", "pathLength", "textAnchor", "dominantBaseline", "preserveAspectRatio"):
        html = html.replace(" " + key.lower() + "=", " " + key + "=")
    assert "/_next/" not in html
    return html


if __name__ == "__main__":
    for file in ("trail/journey.js", "trail/edition.css", "trail/stories.css", "trail/theme.css", "trail/profile.css",
                 "journal/field.css", "journal/field.js", "journal/cases.js", "journal/scenes.js", "journal/folio.js"):
        sync(public / file, book / file)
    sync(public / "images/competition/poet.webp", book / "chapter-assets/images/competition/poet.webp")
    # Chromium restricts external SVG masks in pages opened over file://.
    edge = base64.b64encode((public / "trail/paper-edge.svg").read_bytes()).decode("ascii")
    for style in ("trail/journey.css", "trail/chapter-route.css"):
        route_css = (public / style).read_text(encoding="utf-8")
        (book / style).write_text(
            route_css.replace("./paper-edge.svg", "data:image/svg+xml;base64," + edge), encoding="utf-8"
        )
    for art in ("wild-vista", "step-blue", "summit"):
        sync(public / f"trail/{art}.webp", book / f"trail/{art}.webp")
    css = book / "trail/folio.css"
    css.write_text((public / "trail/folio.css").read_text(encoding="utf-8").replace("../images/", "../chapter-assets/images/"), encoding="utf-8")
    pages = {slug: render(slug) for slug in chapters}
    trail = BeautifulSoup(pages["index"], "html.parser")
    stops = trail.select(".hike-stations article")
    assert len(stops) == len(trail.select(".hike-index button")) == len(trail.select(".trail-art i"))
    for i, stop in enumerate(stops):
        page = stop["id"].removeprefix("stop-")
        chapter = BeautifulSoup(pages[page], "html.parser")
        assert chapter.select_one(f'a[href="index.html#{stop["id"]}"]'), page
        following = stops[i+1]["id"].removeprefix("stop-") if i+1 < len(stops) else "home"
        assert chapter.select_one(".chapter-pass")["data-next"] == following, page
    for slug, html in pages.items():
        (book / (slug + ".html")).write_text(html, encoding="utf-8")
        print(slug, "verified")
