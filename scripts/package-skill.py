"""仅打包受版本管理的独立 Skill，生成可复核的 ZIP 和 SHA256。"""
import argparse
import hashlib
from pathlib import Path
import re
import subprocess
import sys
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills/wild-designer'
VERSION = r'v(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)'


def package_files():
    tracked = subprocess.check_output(['git', 'ls-files', '-z', '--', '.'], cwd=SKILL)
    names = sorted(set(tracked.decode().split('\0')) - {''})
    required = {'LICENSE', 'SKILL.md', 'scripts/profile.py', 'templates/visual-card.md'}
    for name in names:
        if name not in required and not re.fullmatch(
            r'references/[a-z0-9-]+\.md|styles/[a-z0-9-]+/(STYLE\.md|sample\.jpg)', name
        ):
            raise SystemExit(f'请先核对新增的分发文件：{name}')
        path = SKILL / name
        if not path.is_file() or path.resolve() != path:
            raise SystemExit(f'文件缺失或路径包含符号链接：{name}')
    if missing := required.difference(names):
        raise SystemExit(f'缺少必要文件：{sorted(missing)}')
    return names


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('version', help='正式版本标签，例如 v1.0.0')
    parser.add_argument('--output-dir', type=Path, default=ROOT / 'output/releases')
    args = parser.parse_args()
    if not re.fullmatch(VERSION, args.version):
        parser.error('版本必须为 v主版本.次版本.修订号，例如 v1.0.0')

    # 打包前核对六图来源与成品，避免把过期预览纳入新包；不代表发布授权。
    subprocess.run([sys.executable, '-I', str(ROOT / 'scripts/build-style-samples.py'), '--check'], check=True)
    names = package_files()
    archive = args.output_dir / f'wild-designer-{args.version}.zip'
    checksum = archive.with_suffix('.zip.sha256')
    args.output_dir.mkdir(parents=True, exist_ok=True)
    if archive.exists() or checksum.exists():
        parser.error('已有同名发布文件，请指定其他 --output-dir')
    with ZipFile(archive, 'x', compression=ZIP_DEFLATED) as package:
        for name in names:
            # 固定时间、权限和条目顺序，不带入本机文件元数据。
            entry = ZipInfo(f'wild-designer/{name}')
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, (SKILL / name).read_bytes(), compress_type=ZIP_DEFLATED)
    digest = hashlib.sha256(archive.read_bytes()).hexdigest()
    with checksum.open('x', encoding='ascii', newline='\n') as file:
        file.write(f'{digest}  {archive.name}\n')
    print(f'{archive}（{len(names)} 个文件）\n{checksum}')


if __name__ == '__main__':
    main()
