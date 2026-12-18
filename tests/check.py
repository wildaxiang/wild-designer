"""离线检查：入口可移植性、案例文件、文档链接和位图尺寸。只用 Python 标准库。"""
from html.parser import HTMLParser
from pathlib import Path
import re
import struct
import sys

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills/wild-designer'
WEB = ROOT / 'showcase'
STYLES = ['wild-sketch', 'minimal-ink', 'flat-geometry', 'retro-print', 'warm-storybook', 'clay-world',
          'type-journal', 'technical-atlas', 'photo-notes',
          'ink-odyssey', 'midnight-engraving', 'paper-theatre', 'pixel-night', 'surreal-cinema', 'comic-motion',
          'stained-glass', 'thread-notes', 'iso-city',
          'travel-poster', 'aurora-glass', 'field-journal', 'cyanotype',
          'xerox-zine', 'marble-study', 'folk-garden', 'signal-mesh',
          'manga-cut', 'porcelain', 'optical-wave', 'after-dark',
          'modular-miniature', 'collectible-character', 'hard-surface-mecha', 'commercial-type',
          'playful-collage', 'naive-crayon', 'bold-eyes', 'soft-doodle',
          'expressive-toon', 'deadpan-doodle', 'rubber-hose', 'oil-pastel']
SCENES = ['avatar', 'banner', 'cover', 'wordless', 'opinion', 'process']
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


def local(base, ref, boundary):
    if ref.startswith(('https://', 'http://', '#')):
        return
    target = (base / ref.split('#')[0]).resolve()
    check(target.is_relative_to(boundary) and target.exists(), f'文件缺失或越界：{base} → {ref}')


def dimensions(path):
    data = path.read_bytes()
    if data.startswith(b'\x89PNG\r\n\x1a\n'):
        return struct.unpack('>II', data[16:24])
    if data.startswith(b'\xff\xd8'):
        i = 2
        while i + 9 <= len(data) and data[i] == 255:
            if data[i + 1] in (192, 193, 194):
                return struct.unpack('>HH', data[i + 5:i + 9])[::-1]
            i += 2 + int.from_bytes(data[i + 2:i + 4], 'big')
    if data[8:16] == b'WEBPVP8 ' and data[23:26] == b'\x9d\x01\x2a':
        return struct.unpack('<HH', data[26:30])
    if data[8:16] == b'WEBPVP8L' and data[20:21] == b'\x2f':
        # 无损 WebP 的宽、高各占 14 位，编码值为实际尺寸减一。
        bits = int.from_bytes(data[21:25], 'little')
        return (bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1
    if data[8:16] == b'WEBPVP8X':
        return tuple(1 + int.from_bytes(data[i:i+3], 'little') for i in (24, 27))
    raise ValueError(f'无法识别图片：{path}')


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.anchors = set()
        self.feed(path.read_text(encoding='utf8'))
        check(self.anchors <= self.ids, f'无效锚点：{self.anchors - self.ids}')

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == 'id':
                check(value not in self.ids, f'重复 ID：{value}')
                self.ids.add(value)
            if key == 'srcset':
                for choice in value.split(','):
                    local(self.path.parent, choice.strip().split()[0], WEB)
            # 仅允许用户主动打开指定项目链接，不放行外部加载资源。
            if tag == 'a' and key == 'href' and value in (
                'https://github.com/wildaxiang/wild-designer',
                'https://github.com/wildaxiang/wild-designer#快速开始',
                'https://github.com/wildaxiang/wild-designer/issues',
                'https://github.com/wildaxiang/wild-designer/blob/main/CHANGELOG.md',
            ):
                continue
            if key in ('src', 'href'):
                check('://' not in value, f'页面依赖外部资源：{value}')
                if value.startswith('#') and value != '#gallery':
                    self.anchors.add(value[1:])
                local(self.path.parent, value, WEB)


def check_sizes():
    text = (SKILL / 'references/platform-sizes.md').read_text(encoding='utf8')
    sources = set(re.findall(r'^- ([A-Z]\d+)：.*?\]\(https://', text, re.M))
    names = set()
    for line in text.splitlines():
        if not line.startswith('| ') or line.startswith('| ---') or '| 目标像素 |' in line:
            continue
        cells = [v.strip() for v in line.strip('|').split('|')]
        name = cells[0]
        check(name not in names, f'重复平台位置：{name}')
        names.add(name)
        size = re.fullmatch(r'([1-9]\d*)×([1-9]\d*)', cells[1])
        ratio = re.fullmatch(r'(≈?)([1-9]\d*(?:\.\d+)?):([1-9]\d*)', cells[2])
        if not size or not ratio:
            errors.append(f'规格格式错误：{line}')
            continue
        w, h = map(int, size.groups())
        approx, a, b = ratio.groups()
        tolerance = 0.5 * 10 ** -len(a.partition('.')[2]) if approx else 0
        check(abs(w / h - float(a) / int(b)) <= tolerance, f'像素和比例不符：{name}')
        if len(cells) == 5 and cells[3] != '项目预设':
            check(cells[3] in {f'官方推荐 {key}' for key in sources}, f'缺少官方依据：{name}')
    check(bool(names), '平台尺寸表为空')
    return len(names)


def audit():
    size_count = check_sizes()
    entry = (SKILL / 'SKILL.md').read_text(encoding='utf8')
    check(entry.startswith('---\nname: wild-designer\ndescription: ') and '\n---\n' in entry, '入口元数据错误')
    for doc in [*ROOT.glob('*.md'), *(ROOT/'docs').glob('*.md'), *SKILL.rglob('*.md')]:
        text = doc.read_text(encoding='utf8')
        for ref in re.findall(r'\]\(([^)]+)\)|<(?:img src|a href)="([^"]+)"', text):
            local(doc.parent, ref[0] or ref[1], SKILL if SKILL in doc.parents else ROOT)
        if SKILL in doc.parents:
            check(not any(k in text for k in ('野生阿象', '/Users/', '/Volumes/', 'output/')), f'通用规范包含案例或本地路径：{doc}')
    js = (WEB / 'gallery.js').read_text(encoding='utf8')
    gallery_ids = re.findall(r"\[\s*['\"](\d{2})['\"]\s*,\s*['\"]([a-z-]+)['\"]", js)
    check(gallery_ids == [(f'{i:02}', slug) for i, slug in enumerate(STYLES, 1)], '图库编号或排序不一致')
    matched = re.findall(r"'([a-z-]+)'", re.search(r'const matched = new Set\(\[(.*?)\]', js)[1])
    partial = {}
    block = js.split('const gradedScenes = {', 1)[1].split('};', 1)[0]
    for slug, keys in re.findall(r"'([a-z-]+)': \[(.*?)\]", block):
        partial[slug] = re.findall(r"'([a-z-]+)'", keys)
        check(set(partial[slug]) <= set(SCENES), f'局部校色场景错误：{slug}')
    check((set(matched) | set(partial)) <= set(STYLES), '校色版风格名错误')
    check(not set(matched).intersection(partial), '整套和局部校色不得重复登记')
    for n, slug in enumerate(STYLES, 1):
        style = SKILL / 'styles' / slug
        spec = (style / 'STYLE.md').read_text(encoding='utf8')
        check(f'styles/{slug}/STYLE.md' in entry and f'| {n:02} |' in entry, f'入口与图库不一致：{slug}')
        check(spec.startswith(f'# {n:02} · ') and '检查与修正' in spec and '换题配方' in spec, f'风格卡不完整：{slug}')
        check(dimensions(style/'sample.jpg')[0] >= 500, f'校准图过小：{slug}')
        for scene in SCENES:
            path = WEB / 'assets' / slug / (scene + ('.jpg' if scene == 'avatar' else '.webp'))
            if slug in matched or scene in partial.get(slug, ()):
                for key in ([scene, scene + '-display'] if scene in ('opinion', 'process') else [scene]):
                    source = path if key == scene else path.with_name(key + '.webp')
                    corrected = path.parent / 'matched' / (key + '.webp')
                    check(dimensions(corrected) == dimensions(source), f'校色版尺寸变化：{corrected}')
            w, h = dimensions(path)
            ratio = {'avatar': 1, 'cover': 2.35, 'wordless': 2.5, 'banner': 3}.get(scene)
            check(w >= (960 if scene == 'avatar' else 1440), f'宽度不足：{path}')
            check(not ratio or abs(w/h - ratio) < .005, f'比例异常：{path} {w}×{h}')
            if scene in ('opinion', 'process'):
                display = WEB / 'assets' / slug / (scene + '-display.webp')
                if not display.exists():
                    errors.append(f'缺少正文展示版：{display}')
                    continue
                dw, dh = dimensions(display)
                check(abs(dw/dh - 16/9) < .005, f'正文预览须为 16:9：{display} {dw}×{dh}')
    Page(WEB / 'index.html')
    Page(WEB / 'wild-sketch/index.html')
    for leaf in ('cover-x.png', 'cover-letter.png', 'wild-sketch-views-01-hd.png', 'wild-sketch-faces-01-hd.png'):
        dimensions(WEB / 'wild-sketch' / leaf)
    dimensions(WEB / 'assets/wild-sketch/transfer.webp')
    overview = WEB / 'assets/overview'
    check(dimensions(overview / 'styles-zh.webp') == dimensions(overview / 'styles-en.webp'),
          '中英文风格总览尺寸不一致')
    check({d.name for d in (SKILL/'styles').iterdir() if d.is_dir()} == set(STYLES), '风格目录与清单不一致')
    if errors:
        sys.exit('\n'.join(errors))
    print(f'通过：{size_count} 条平台规格、Skill 自包含链接、{len(STYLES)} 张风格卡、{len(STYLES)*len(SCENES)} 张场景图、双语总览与迁移图、2 个本地页面与文档路径。')


if __name__ == '__main__':
    audit()
