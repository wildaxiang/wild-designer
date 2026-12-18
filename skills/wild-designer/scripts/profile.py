"""本地视觉档案。仅保存明确确认的版本，不修改参考图。"""
import argparse
import hashlib
import json
from pathlib import Path
import sys
import tempfile


STORE = Path.home() / '.wild-designer'
FIELDS = {'style', 'colors', 'type', 'identity', 'layout', 'avoid', 'usage', 'image'}


def folder(project):
    if project is None:
        return STORE / 'personal'
    root = Path(project).resolve(strict=True)
    if not root.is_dir() or root == Path.home().resolve() or root == root.parent:
        raise ValueError('请指定创作项目根目录')
    key = hashlib.sha256(str(root).encode()).hexdigest()
    return STORE / ('project-' + key)


def snapshot(base, version=None):
    if STORE.is_symlink() or base.is_symlink():
        raise ValueError('档案目录不能是符号链接')
    if version is None:
        if not base.exists():
            return 0, {}
        version = max((int(p.stem) for p in base.iterdir()
                       if p.suffix == '.json' and p.stem.isdecimal()), default=0)
        if not version:
            return 0, {}
    path = base / f'{version}.json'
    if path.is_symlink() or not path.is_file():
        raise ValueError('找不到可用的档案版本')
    data = json.loads(path.read_text(encoding='utf8'))
    if not isinstance(data, dict) or not data:
        raise ValueError('档案格式错误')
    for name, card in data.items():
        if not name.strip() or not isinstance(card, dict) or not card.get('style'):
            raise ValueError('档案缺少品牌或风格')
        if card.keys() - FIELDS - {'digest'} or not all(isinstance(v, str) and v.strip() for v in card.values()):
            raise ValueError('档案字段错误')
        if ('image' in card) != ('digest' in card):
            raise ValueError('参考图记录不完整')
    return version, data


def fingerprint(image):
    path = Path(image)
    if not path.is_absolute() or path.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'}:
        raise ValueError('请提供已授权本地参考图的绝对路径')
    if path.resolve() != path or not path.is_file():
        raise ValueError('参考图不可用或路径含链接')
    digest = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(65536), b''):
            digest.update(chunk)
    return digest.hexdigest()


def lookup(project, brand, personal, version):
    scope = 'project' if project else 'personal'
    number, cards = snapshot(folder(project), version)
    # 项目有记录时即使品牌不匹配，也不能悄悄切换到个人档案。
    if not cards and project and personal and version is None:
        scope = 'personal'
        number, cards = snapshot(folder(None))
    result = {'scope': scope, 'version': number}
    if not brand and len(cards) > 1:
        return dict(result, status='choose', brands=sorted(cards))
    if not brand and cards:
        brand = next(iter(cards))
    if brand not in cards:
        return dict(result, status='missing')
    card = cards[brand].copy()
    status = 'ready'
    if 'image' in card:
        expected = card.pop('digest')
        try:
            if fingerprint(card['image']) != expected:
                status = 'image_changed'
        except (ValueError, OSError):
            status = 'image_missing'
        if status != 'ready':
            del card['image']
    return dict(result, status=status, brand=brand, card=card)


def save(project, brand, expected, patch):
    if not brand or not isinstance(patch, dict) or not patch or patch.keys() - FIELDS:
        raise ValueError('需要品牌名和有效的长期偏好字段')
    base = folder(project)
    number, cards = snapshot(base)
    if expected != number:
        raise ValueError('档案版本已变化，请重新读取后核对')
    card = cards.setdefault(brand, {})
    for key, value in patch.items():
        if value is None:
            card.pop(key, None)
        elif isinstance(value, str) and value.strip():
            card[key] = value.strip()
        else:
            raise ValueError('字段须为非空文本或 null')
    if not card.get('style'):
        raise ValueError('首次保存需要明确风格')
    if 'image' in patch:
        card.pop('digest', None)
        if 'image' in card:
            card['digest'] = fingerprint(card['image'])
    for directory in (STORE, base):
        directory.mkdir(mode=0o700, exist_ok=True)
    target = base / f'{number + 1}.json'
    # 写完再创建正式名称。并发保存只能有一方成功，旧版始终不变。
    with tempfile.NamedTemporaryFile(dir=base, delete=False) as temp:
        source = Path(temp.name)
    try:
        source.write_text(json.dumps(cards, ensure_ascii=False, indent=2), encoding='utf8')
        target.hardlink_to(source)
    finally:
        source.unlink(missing_ok=True)
    if snapshot(base, number + 1)[1] != cards:
        raise ValueError('档案回读不一致')
    return {'status': 'saved', 'brand': brand, 'version': number + 1, 'path': str(target)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['load', 'save'])
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument('--project')
    scope.add_argument('--personal', action='store_true')
    parser.add_argument('--allow-personal', action='store_true')
    parser.add_argument('--brand', type=str.strip)
    parser.add_argument('--version', type=int)
    parser.add_argument('--confirmed', action='store_true')
    args = parser.parse_args()
    if args.project == '' or args.brand == '':
        parser.error('项目或品牌不能为空')
    if args.action == 'load':
        return lookup(args.project, args.brand, args.allow_personal, args.version)
    if not args.confirmed or args.version is None or args.allow_personal:
        parser.error('保存需要明确授权、当前版本和唯一范围')
    return save(args.project, args.brand, args.version, json.load(sys.stdin))


if __name__ == '__main__':
    try:
        print(json.dumps(main(), ensure_ascii=False))
    except (OSError, ValueError) as error:
        sys.exit(f'无法完成档案操作：{error}')
