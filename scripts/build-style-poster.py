"""从风格册生成中英文 SVG 母版、高清 PNG 与 README WebP。"""
import base64
import json
import random
import subprocess
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.sax.saxutils import escape

from PIL import Image, ImageFont

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / 'showcase'
MASTERS = ROOT / 'output/posters'
PUBLIC = WEB / 'assets/overview'
WIDTH, COLS, MARGIN, GAP = 3000, 3, 30, 54
CELL = (WIDTH - 2 * MARGIN - (COLS - 1) * GAP) // COLS
COVER = round(CELL / 2.35)
AVATAR, INSET, ROW_GAP = 120, 24, 62
EDGE = 21  # 最大内收像素；设为 0 恢复直边
PITCH = COVER + INSET + AVATAR + ROW_GAP


def gallery():
    # 只加载本仓库的风格定义和图片路由，不启动页面或模拟交互。
    js = (WEB / 'gallery.js').read_text(encoding='utf-8')
    data = js[:js.index('const scenes =')]
    paths = js[js.index('const matched ='):js.index('const displayImage =')]
    export = '''console.log(JSON.stringify(styles.map(s => ({
      id:s.id, slug:s.slug, zh:s.name, en:s.en,
      cover:image(s,'cover'), avatar:image(s,'avatar')
    }))));'''
    rows = json.loads(subprocess.check_output(['node', '-'], input=(data + paths + export).encode()))
    if not rows or len({r['slug'] for r in rows}) != len(rows):
        raise ValueError('风格目录为空或重复')
    for i, row in enumerate(rows, 1):
        if row['id'] != f'{i:02}' or not all(row.values()):
            raise ValueError(f'第 {i} 套风格编号或字段有误')
    return rows


def embedded(path, size):
    # 以内嵌 PNG 保留位图，避免编辑器不支持 WebP 或移动母版后断链。
    source = (WEB / path).resolve()
    if not source.is_relative_to((WEB / 'assets').resolve()):
        raise ValueError(path)
    with Image.open(source) as original:
        im = original.convert('RGBA' if 'A' in original.getbands() else 'RGB')
        im.thumbnail(size, Image.Resampling.LANCZOS)
        buf = BytesIO()
        im.save(buf, 'PNG')
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode('ascii')


def font(families, language):
    for family in families:
        match = subprocess.check_output(['fc-match', '-f', '%{family}\n%{file}\n%{index}', family], text=True)
        names, path, index = match.splitlines()
        if family in names.split(','):
            return family, ImageFont.truetype(path, 56, index=int(index))
    raise RuntimeError(f'缺少 {language} 字体，请安装 {families[0]}')


def paper_edge(slug):
    # 每套风格独立取样，换语言、重排或增加风格时轮廓不变。
    rng = random.Random(slug)

    def bends(length, segments):
        phase = rng.randrange(2)
        for i in range(1, segments):
            offset = (i + rng.uniform(-0.18, 0.18)) * length / segments
            depth = rng.uniform(0.68, 1) if (i + phase) % 2 else rng.uniform(0.03, 0.24)
            yield round(offset), round(EDGE * depth)

    def corner():
        return round(EDGE * rng.uniform(0.32, 0.85))

    points = [
        (corner(), corner()), *bends(CELL, rng.randint(4, 6)),
        (CELL - corner(), corner()), *((CELL - d, y) for y, d in bends(COVER, 3)),
        (CELL - corner(), COVER - corner()), *((CELL - x, COVER - d) for x, d in bends(CELL, 5)),
        (corner(), COVER - corner()), *((d, COVER - y) for y, d in bends(COVER, 3)),
    ]
    # 这些封面的纸飞机、耳朵或书脊贴近上沿，保留右半幅的细节。
    if slug in {'technical-atlas', 'photo-notes', 'ink-odyssey', 'comic-motion',
                'travel-poster', 'xerox-zine', 'modular-miniature', 'collectible-character',
                'hard-surface-mecha', 'commercial-type', 'playful-collage', 'rubber-hose'}:
        points = [(x, min(y, 5) if x > CELL * 0.3 and y <= EDGE else y) for x, y in points]
    return ' '.join(f'{x},{y}' for x, y in points)


def card(row, index, lang, face, numerals):
    family, measure = face
    name = row[lang]
    slug = row['slug']
    x = MARGIN + index % COLS * (CELL + GAP)
    y = MARGIN + index // COLS * PITCH
    top = COVER + INSET
    mid = top + AVATAR // 2
    label = AVATAR + 110
    size = min(59 if lang == 'zh' else 56, int(56 * (CELL - label - 12) / measure.getlength(name)))
    baseline = mid + round(size * (0.34 if lang == 'zh' else 0.32))
    return f'''<g id="{slug}" transform="translate({x} {y})">
  <title>{row['id']} {escape(name)}</title>
  <defs><clipPath id="{slug}-edge"><polygon points="{paper_edge(slug)}"/></clipPath></defs>
  <image id="{slug}-cover" clip-path="url(#{slug}-edge)" width="{CELL}" height="{COVER}" preserveAspectRatio="xMidYMid meet" xlink:href="{row['cover']}"/>
  <g transform="translate(0 {top})" clip-path="url(#round-avatar)">
    <image id="{slug}-avatar" width="{AVATAR}" height="{AVATAR}" preserveAspectRatio="xMidYMid slice" xlink:href="{row['avatar']}"/>
  </g>
  <text id="{slug}-number" x="{AVATAR+32}" y="{mid+15}" font-family="{numerals}, serif" font-size="46" fill="#716B63">{row['id']}</text>
  <text id="{slug}-name" x="{label}" y="{baseline}" font-family="{family}, serif" font-size="{size}" fill="#22211F">{escape(name)}</text>
</g>'''


def render(rows, lang, face, numerals, folder):
    height = 2 * MARGIN + ((len(rows) + COLS - 1) // COLS) * PITCH - ROW_GAP
    stem = folder / f'styles-{lang}'
    svg, png, webp = [stem.with_suffix(ext) for ext in ('.svg', '.png', '.webp')]
    with svg.open('w', encoding='utf-8') as out:
        print(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{WIDTH}" height="{height}" viewBox="0 0 {WIDTH} {height}">
<title>Wild Designer · {len(rows)}</title>
<defs><clipPath id="round-avatar"><circle cx="{AVATAR//2}" cy="{AVATAR//2}" r="{AVATAR//2}"/></clipPath></defs>
<rect width="100%" height="100%" fill="#FCFBF8"/>''', file=out)
        for i, row in enumerate(rows):
            print(card(row, i, lang, face, numerals), file=out)
        print('</svg>', file=out)
    # 仅对上面自行生成的内嵌位图母版放宽 XML 大小限制。
    subprocess.run(['rsvg-convert', '--unlimited', '-o', png, svg], check=True)
    with Image.open(png) as original:
        if original.size != (WIDTH, height):
            raise ValueError('母版尺寸异常')
        preview = original.convert('RGB').resize((1800, round(height * 1800 / WIDTH)), Image.Resampling.LANCZOS)
        preview.save(webp, quality=87, method=6)
    with Image.open(webp) as check:
        check.load()
        if check.size != preview.size:
            raise ValueError('预览尺寸异常')
    print(lang, face[0], WIDTH, height, preview.size, webp.stat().st_size, 'bytes')


def main():
    rows = gallery()
    faces = {'zh': font(['Noto Serif CJK SC', 'Source Han Serif SC', 'Songti SC'], '中文'),
             'en': font(['STIX Two Text', 'Liberation Serif', 'DejaVu Serif'], '英文')}
    for row in rows:
        row['cover'] = embedded(row['cover'], (CELL, COVER))
        row['avatar'] = embedded(row['avatar'], (AVATAR * 2, AVATAR * 2))
    MASTERS.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    # 两种语言均渲染成功后才更新导出文件。
    with TemporaryDirectory(dir=MASTERS) as tmp:
        for lang, face in faces.items():
            render(rows, lang, face, faces['en'][0], Path(tmp))
        for path in Path(tmp).iterdir():
            path.replace((PUBLIC if path.suffix == '.webp' else MASTERS) / path.name)


if __name__ == '__main__':
    main()
