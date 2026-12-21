#!/usr/bin/env python3
"""
Import the 48 English blog posts from the live-site capture into
src/content/blog/<file>.md (Markdown + front matter).

    python3 scripts/import-blog.py            # from the site/ folder

Reads ../capture/blog-posts.csv, ../capture/pages/blog/<slug>.html (rendered
HTML; the post body is the RichTextContainer in the "Content Section") and
../capture/content/blog/<slug>.json (title, meta, og). Copies each cover into
src/assets/images/blog/ if it is not there yet. Re-running overwrites the .md
files, so hand edits to posts would be lost: after the first import, edit the
Markdown files directly instead.

Body conversion: h1/h2 -> ##, h3 -> ###, p, strong, em, ul/ol, blockquote,
line breaks (backslash at line end). Links: <a> without href (Framer's dead
scripture "links") become plain text; links to dreamerschurch.com become
site-relative; old-domain links are mapped by LINK_MAP below.
"""
import csv, json, os, re, shutil, sys, urllib.parse
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
CAP = os.path.join(os.path.dirname(SITE), 'capture')
OUT = os.path.join(SITE, 'src', 'content', 'blog')
IMG = os.path.join(SITE, 'src', 'assets', 'images')

# Links in post bodies that need changing (see TRANSLATION/README notes).
# dreamers.church (old SnapPages domain) now redirects every URL to the home
# page, so each link points to the matching page on this site instead.
LINK_MAP = {
    'https://dreamers.church/blog/2024/12/23/the-promise-of-peace': '/blog/the-promise-of-peace',
    'https://dreamers.church/blog/2024/12/30/living-with-kingdom-anticipation-the-story-begins': '/blog/living-with-kingdom-anticipation-the-story-begins',
    'https://dreamers.church/media': '/media',
    'https://dreamers.church/waterbaptism': '/events',
    # 404 on the live site; Water Baptism Sunday sign-up is on /events
    'https://dreamerschurch.com/waterbaptism': '/events',
    # Old SnapPages file host -> self-hosted copy
    'https://storage2.snappages.site/GM2QDM/assets/files/Legacy-Guide-2024.pdf': '/files/Legacy-Guide-2024.pdf',
}

VOID = {'br', 'img', 'hr', 'meta', 'link', 'input', 'source', 'wbr'}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.children, self.parent = tag, dict(attrs), [], parent

    def iter(self):
        for c in self.children:
            if isinstance(c, Node):
                yield c
                yield from c.iter()

    def find(self, pred):
        return next((n for n in self.iter() if pred(n)), None)


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.cur = Node('root', {}, None)

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, d):
        self.cur.children.append(d)


def esc(text):
    text = text.replace('\\', '\\\\')
    for ch in '*_[]`<':
        text = text.replace(ch, '\\' + ch)
    return text


def map_href(href):
    if href in LINK_MAP:
        return LINK_MAP[href]
    if href.startswith('../'):
        return '/' + href[3:]
    m = re.match(r'^https://dreamerschurch\.com(/[^?#]*)?(.*)$', href)
    if m:
        return (m.group(1) or '/') + m.group(2)
    return href


def inline(node):
    out = []
    for c in node.children:
        if isinstance(c, str):
            out.append(esc(c.replace('\xa0', ' ')))
            continue
        t = c.tag
        if t == 'br':
            out.append('\\\n')
        elif t in ('strong', 'b', 'em', 'i'):
            inner = inline(c)
            if not inner.strip():
                out.append(inner)
                continue
            mark = '**' if t in ('strong', 'b') else '*'
            lead = inner[: len(inner) - len(inner.lstrip())]
            trail = inner[len(inner.rstrip()):]
            core = inner.strip()
            prev = out[-1] if out else ''
            if core.startswith('*') or core.endswith('*') or prev.endswith('*'):
                # Nested/adjacent emphasis: Markdown asterisks would collide
                # (e.g. "*****"), so use plain HTML tags here.
                tag = 'strong' if t in ('strong', 'b') else 'em'
                core = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', core)
                core = re.sub(r'(?<![*\\])\*(?!\*)(.+?)(?<![*\\])\*(?!\*)', r'<em>\1</em>', core)
                out.append(f'{lead}<{tag}>{core}</{tag}>{trail}')
            else:
                out.append(f'{lead}{mark}{core}{mark}{trail}')
        elif t == 'a':
            inner = inline(c)
            href = c.attrs.get('href')
            if href:
                new = map_href(href)
                # A link whose text is the old URL shows the new address too.
                shown = inner.strip('*').replace('\\', '')
                if new != href and new.startswith('/') and re.match(r'^https?://\S+$', shown):
                    inner = inner.replace(shown, 'https://dreamerschurch.com' + new)
                out.append(f'[{inner}]({new})')
            else:
                out.append(inner)
        else:
            out.append(inline(c))
    s = ''.join(out)
    # a hard break at the very end of a block means nothing
    s = re.sub(r'(\\\n)+$', '', s)
    return s


def line_start_escape(s):
    lines = s.split('\n')
    fixed = []
    for ln in lines:
        if re.match(r'^(#|>|\+|-\s|\d+[.)]\s)', ln):
            ln = '\\' + ln
        fixed.append(ln)
    return '\n'.join(fixed)


def block(node, blocks):
    for c in node.children:
        if isinstance(c, str):
            if c.strip():
                blocks.append(line_start_escape(esc(c.strip())))
            continue
        t = c.tag
        if t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
            level = '###' if t in ('h3', 'h4', 'h5', 'h6') else '##'
            txt = inline(c).replace('\\\n', ' ').strip()
            if txt:
                blocks.append(f'{level} {txt}')
        elif t == 'p':
            txt = inline(c).strip()
            # Framer posts often use one <p> with <br><br> between paragraphs:
            # turn blank lines made of line breaks into real paragraphs.
            for part in re.split(r'(?:\\\n)(?:[ \t]*\\\n)+', txt):
                part = re.sub(r'^(\\\n)+', '', part).strip()
                part = re.sub(r'(\\\n)+$', '', part).strip()
                if part and part != '\\':
                    blocks.append(line_start_escape(part))
        elif t in ('ul', 'ol'):
            items = []
            n = 0
            for li in c.children:
                if not isinstance(li, Node) or li.tag != 'li':
                    continue
                n += 1
                parts = []
                for sub in li.children:
                    if isinstance(sub, Node) and sub.tag == 'p':
                        parts.append(inline(sub).strip())
                    elif isinstance(sub, Node):
                        parts.append(inline(sub).strip())
                    elif sub.strip():
                        parts.append(esc(sub.strip()))
                txt = '\\\n'.join(p for p in parts if p)
                marker = f'{n}.' if t == 'ol' else '-'
                pad = ' ' * (len(marker) + 1)
                txt = txt.replace('\n', '\n' + pad)
                items.append(f'{marker} {txt}')
            if items:
                blocks.append('\n'.join(items))
        elif t == 'blockquote':
            inner = []
            block(c, inner)
            if not inner:
                txt = inline(c).strip()
                inner = [txt] if txt else []
            if inner:
                blocks.append('\n>\n'.join('\n'.join('> ' + l for l in b.split('\n')) for b in inner))
        else:
            block(c, blocks)


def yaml_str(s):
    return json.dumps(s, ensure_ascii=False)


def file_name(slug_decoded):
    base = slug_decoded
    base = base.replace('’', '').replace('—', '-').replace('–', '-')
    base = re.sub(r'[^a-z0-9()-]+', '-', base.lower())
    base = re.sub(r'-+', '-', base).strip('-').replace('(', '').replace(')', '')
    return base + '.md'


def main():
    # Full CMS titles (CSV `title` is cut at " | ") from the blog index data.
    idx = open(os.path.join(SITE, 'src', 'data', 'pages', 'blog.ts')).read()
    titles = dict(re.findall(r'"slug": "([^"]+)",\s*"title": "((?:[^"\\]|\\.)*)"', idx))
    rows = list(csv.DictReader(open(os.path.join(CAP, 'blog-posts.csv'), encoding='utf-8')))
    os.makedirs(OUT, exist_ok=True)
    report = []
    for r in rows:
        slug = r['slug']
        dec = urllib.parse.unquote(slug)
        html_path = os.path.join(CAP, 'pages', 'blog', dec + '.html')
        if not os.path.exists(html_path):
            html_path = os.path.join(CAP, 'pages', 'blog', slug + '.html')
        json_path = html_path.replace(os.path.join('pages', 'blog'), os.path.join('content', 'blog')).replace('.html', '.json')
        meta = json.load(open(json_path, encoding='utf-8'))
        p = Parser()
        p.feed(open(html_path, encoding='utf-8').read())
        sec = p.root.find(lambda n: n.tag == 'section' and n.attrs.get('data-framer-name') == 'Content Section')
        rt = sec.find(lambda n: n.attrs.get('data-framer-component-type') == 'RichTextContainer')
        blocks = []
        block(rt, blocks)
        body = '\n\n'.join(blocks).strip() + '\n'

        # Hero banner image (shown on the post) vs og:image
        banner = p.root.find(lambda n: n.attrs.get('data-framer-name') == 'Banner Image')
        bimg = banner.find(lambda n: n.tag == 'img') if banner else None
        cover_url = (bimg.attrs.get('src') if bimg else meta['og'].get('og:image', '')).split('?')[0]
        cover_alt = (bimg.attrs.get('alt') if bimg else '') or ''
        cover = cover_url.rsplit('/', 1)[-1]
        dest = os.path.join(IMG, 'blog', cover)
        if not os.path.exists(dest) and not os.path.exists(os.path.join(IMG, cover)):
            src = os.path.join(CAP, 'assets', 'images', cover)
            shutil.copy(src, dest)
            report.append(f'copied cover {cover}')
        cover_rel = '../../assets/images/blog/' + cover if os.path.exists(dest) else '../../assets/images/' + cover

        og_img = meta['og'].get('og:image', '').split('?')[0].rsplit('/', 1)[-1]
        if og_img and og_img != cover:
            report.append(f'{dec}: og:image {og_img} differs from banner {cover}')

        date = r['date']
        from datetime import datetime
        iso = datetime.strptime(date, '%b %d, %Y').strftime('%Y-%m-%d')
        title = titles.get(slug, r['title'])
        fm = [
            '---',
            f'slug: {yaml_str(slug)}',
            f'title: {yaml_str(title)}',
            f'date: {iso}',
            f'category: {yaml_str(r["category"])}',
            f'seoTitle: {yaml_str(meta["title"])}',
            f'description: {yaml_str(meta.get("description") or r["excerpt_meta_description"])}',
            f'cover: {cover_rel}',
            f'coverAlt: {yaml_str(cover_alt)}',
            '---',
            '',
        ]
        name = file_name(dec)
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write('\n'.join(fm) + body)
    print(f'{len(rows)} posts written to {OUT}')
    for line in report:
        print(' -', line)


if __name__ == '__main__':
    sys.exit(main())
