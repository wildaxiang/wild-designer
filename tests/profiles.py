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
    current = Path(saved['path']).with_name('4.json')
    current.write_text('{', encoding='utf8')
    run('load', *project, '--allow-personal', fail=True)
    run(*save, '4', data={'style': '02'}, fail=True)
    assert not list(first.iterdir()) and not list(second.iterdir())


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as folder:
        test(Path(folder).resolve())
    print('通过：独立安装副本、跨进程读取、授权与范围、品牌隔离、版本冲突、增量更新、图片变化和损坏档案。')
