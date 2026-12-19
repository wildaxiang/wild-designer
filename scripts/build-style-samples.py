"""按网站实际选版生成 42 张带用途标签的六图离线预览；--check 不依赖 Pillow 或字体。"""
import argparse
import importlib.util
import json
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
# -I 下也能复用仓库内已审核的选图与字体逻辑，不依赖当前工作目录。
spec = importlib.util.spec_from_file_location('poster', ROOT / 'scripts/build-style-poster.py')
poster = importlib.util.module_from_spec(spec)
sys.dont_write_bytecode = True
spec.loader.exec_module(poster)
SCENES = ('avatar', 'banner', 'cover', 'wordless', 'opinion', 'process')
LABELS = ('头像', '横幅', '有字封面', '无字封面', '观点', '步骤')
SIZE = (1600, 1500)
MAX_BYTES = 900_000
MANIFEST = ROOT / 'scripts/style-samples.json'


def state(rows):
    return {
        'generator': poster.digest(Path(__file__)),
        'size': list(SIZE),
        'styles': {row['slug']: {
            'id': row['id'], 'name': row['zh'],
            'sources': {key: {'path': row[key], 'sha256': poster.digest(poster.source_file(row[key]))}
                        for key in SCENES},
            'sample': poster.digest(ROOT / 'skills/wild-designer/styles' / row['slug'] / 'sample.jpg'),
        } for row in rows},
    }


def check_samples():
    current = state(poster.gallery(SCENES))
    saved = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    if current != saved or any(not source['sha256'] for row in current['styles'].values()
                               for source in row['sources'].values()):
        raise SystemExit('六图预览已过期或源图缺失，请运行 python3 scripts/build-style-samples.py')
    print(f'通过：{len(current["styles"])} 套六图预览与网站选版、源图及生成器指纹一致。')


def render(row, target, face):
    from PIL import Image, ImageDraw
    sheet = Image.new('RGB', SIZE, '#F6F5F2')
    draw = ImageDraw.Draw(sheet)
    draw.text((28, 30), f'{row["id"]} · {row["zh"]} / {row["en"]}', font=face, fill='#252525')
    for i, (key, label) in enumerate(zip(SCENES, LABELS)):
        x, y = 28 + (i % 2) * 786, 94 + (i // 2) * 450
        draw.text((x, y), label, font=face, fill='#252525')
        # 等比缩小、完整展示，不用网页正文 display 副本，不裁头像或封面。
        with Image.open(poster.source_file(row[key])) as source:
            image = source.convert('RGB')
            image.thumbnail((758, 388), Image.Resampling.LANCZOS)
            sheet.paste(image, (x + (758 - image.width) // 2, y + 44 + (388 - image.height) // 2))
    draw.text((28, 1460), '六图预览仅供风格校准；微调请使用对应单张原图。', font=face, fill='#525252')
    sheet.save(target, 'JPEG', quality=82, subsampling=0, optimize=True)
    with Image.open(target) as image:
        image.load()
        if image.size != SIZE or target.stat().st_size > MAX_BYTES:
            raise ValueError(f'预览尺寸或体积超限：{row["slug"]}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    if args.check:
        check_samples()
        return
    rows = poster.gallery(SCENES)
    face = poster.font(['Noto Serif CJK SC', 'Source Han Serif SC', 'Songti SC'], '中文')[1].font_variant(size=26)
    # 先完成全部渲染，再替换派生图；不保留旧观点缩图，不改网站原图。
    (ROOT / 'output').mkdir(exist_ok=True)
    with TemporaryDirectory(dir=ROOT / 'output') as directory:
        for row in rows:
            render(row, Path(directory) / f'{row["slug"]}.jpg', face)
        for row in rows:
            (Path(directory) / f'{row["slug"]}.jpg').replace(
                ROOT / 'skills/wild-designer/styles' / row['slug'] / 'sample.jpg')
    MANIFEST.write_text(json.dumps(state(rows), ensure_ascii=False, indent=2) + '\n')
    sizes = [(ROOT / 'skills/wild-designer/styles' / row['slug'] / 'sample.jpg').stat().st_size for row in rows]
    print(f'已生成 {len(rows)} 张 {SIZE[0]}×{SIZE[1]} 六图预览，共 {sum(sizes):,} 字节，最大 {max(sizes):,} 字节。')


if __name__ == '__main__':
    main()
