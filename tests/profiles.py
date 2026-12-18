"""每次操作启动新进程，仅在临时主目录使用虚构档案。"""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile


def test(home):
    source = Path(__file__).resolve().parents[1] / 'skills/wild-designer'
    skill = shutil.copytree(source, home / 'installed')
    script = skill / 'scripts/profile.py'
    first, second = home / '项目一', home / '项目二'
    first.mkdir()
    second.mkdir()
    env = dict(os.environ, HOME=str(home), USERPROFILE=str(home))

    # 在第一次写入前确认子进程的主目录确实隔离。
    actual = subprocess.check_output([sys.executable, '-I', '-c', 'from pathlib import Path; print(Path.home())'],
                                     env=env, text=True)
    if Path(actual.strip()).resolve() != home:
        raise RuntimeError('临时主目录未生效，停止测试')

    def run(*args, data=None, fail=False):
        result = subprocess.run([sys.executable, '-I', script, *args], env=env, cwd=home,
                                input=json.dumps(data), text=True, capture_output=True)
        if fail:
            assert result.returncode != 0, args
            return
        assert result.returncode == 0, result.stderr
        return json.loads(result.stdout)

    project = ['--project', first]
    other = ['--project', second]
    brand = ['--brand', '慢读']
    save = ['save', *project, *brand, '--confirmed', '--version']
    run('load', '--project', home, fail=True)
    assert run('load', *project)['status'] == 'missing'
    run('save', *project, *brand, '--version', '0', data={'style': '01'}, fail=True)
    assert not (home / '.wild-designer').exists()
    run('save', '--personal', *brand, '--version', '0', '--confirmed', data={'style': '07'})
    assert run('load', *other)['status'] == 'missing'
    assert run('load', *other, '--allow-personal')['card']['style'] == '07'
    image = shutil.copyfile(skill / 'styles/wild-sketch/sample.jpg', first / '参考图.jpg')
    original = image.read_bytes()
    card = {'style': '01', 'colors': '暖白', 'image': str(image)}
    saved = run(*save, '0', data=card)
    assert saved['status'] == 'saved' and Path(saved['path']).is_relative_to(home / '.wild-designer')
    assert run('load', *project, '--allow-personal')['card'] == card
    run(*save, '0', data={'style': '02'}, fail=True)
    run(*save, '1', data={'temporary': '深色'}, fail=True)
    run(*save, '1', data={'colors': '浅灰'})
    assert run('load', *project)['card'] == dict(card, colors='浅灰')
    assert run('load', *project, '--version', '1')['card'] == card
    assert image.read_bytes() == original
    run('save', *project, '--brand', '旅行', '--confirmed', '--version', '2', data={'style': '19'})
    choices = run('load', *project, '--allow-personal')
    assert choices['status'] == 'choose' and 'card' not in choices
    assert run('load', *project, '--brand', '其他', '--allow-personal')['status'] == 'missing'
    assert run('load', *project, *brand)['card']['style'] == '01'
    assert run('load', *project, *brand, '--version', '1')['card'] == card
    assert run('load', *project, '--brand', '旅行', '--version', '1')['status'] == 'missing'
    image.write_bytes(b'changed')
    changed = run('load', *project, *brand)
    assert changed['status'] == 'image_changed' and 'image' not in changed['card']
    image.unlink()
    assert run('load', *project, *brand)['status'] == 'image_missing'
    run(*save, '3', data={'image': None})
    assert run('load', *project, *brand)['card'] == {'style': '01', 'colors': '浅灰'}
    assert run('load', *project, '--brand', '旅行')['card'] == {'style': '19'}
    assert run('load', '--personal')['card'] == {'style': '07'}
    # 在旧快照上新增两组作品，普通查询不展开路径，单独读时按原顺序校验。
    image.write_bytes(original)
    layout = first / '排版.html'
    layout.write_text('<p>慢读</p>', encoding='utf8')
    files = [str(layout), str(image)]
    note = ['--work', '周报']
    read = ['load', *project, *brand, *note]
    run('save', *project, *brand, *note, '--version', '4', data={'files':files}, fail=True)
    for bad in [[], [str(first)], ['排版.html'], [str(script)], files + [None], None]:
        run(*save, '4', *note, data={'files': bad}, fail=True)
    run(*save, '4', *note, data={'files': files})
    run(*save, '4', *note, data={'files': None}, fail=True)
    run(*save, '5', '--work', '头像', data={'files': [str(image)]})
    run(*save, '6', data={'colors': '墨黑'})
    listing = run('load', *project, *brand)
    assert set(listing['works']) == {'周报', '头像'} and str(first) not in str(listing)
    assert run(*read)['files'] == files and run(*read)['status'] == 'work_ready'
    assert run(*read, '--version', '4')['status'] == 'work_missing'
    assert run('load', *project, '--brand', '旅行', *note)['status'] == 'work_missing'
    assert run('load', '--personal', *brand, *note)['status'] == 'work_missing'
    assert run('load', *other, *brand, *note)['status'] == 'missing'
    run(*read, '--allow-personal', fail=True)
    run('load', *project, *note, fail=True)
    image.write_bytes(b'changed')
    invalid = run(*read)
    assert invalid['status'] == 'file_changed' and invalid['index'] == 2 and 'files' not in invalid
    image.unlink()
    assert run(*read)['status'] == 'file_missing'
    run(*save, '7', *note, data={'files': [str(layout)]})
    assert run(*read)['files'] == [str(layout)]
    run(*save, '8', *note, data={'files': None})
    assert run(*read)['status'] == 'work_missing' and run('load', *project, *brand)['works'] == ['头像']
    assert run(*read, '--version', '8')['files'] == [str(layout)]
    assert layout.read_text(encoding='utf8') == '<p>慢读</p>'
    layout.unlink()
    current = Path(saved['path']).with_name('9.json')
    current.write_text('{', encoding='utf8')
    run('load', *project, '--allow-personal', fail=True)
    run(*save, '9', data={'style': '02'}, fail=True)
    assert not list(first.iterdir()) and not list(second.iterdir())


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as folder:
        test(Path(folder).resolve())
    print('通过：独立安装副本、跨进程读取、授权与范围、品牌隔离、版本冲突、增量更新、作品关联与解绑、图片变化和损坏档案。')
