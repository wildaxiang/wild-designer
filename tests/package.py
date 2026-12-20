"""在临时目录检查发布包，不创建标签或上传附件。"""
import hashlib
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills/wild-designer'


def build(directory, version='v0.0.0', *, reject=False):
    result = subprocess.run(
        [sys.executable, '-I', 'scripts/package-skill.py', version, '--output-dir', directory],
        cwd=ROOT, capture_output=True, text=True,
    )
    assert (result.returncode != 0) == reject, result.stderr or version
    return directory / f'wild-designer-{version}.zip'


with TemporaryDirectory() as directory:
    temp = Path(directory)
    archive = build(temp)
    build(temp, reject=True)
    build(temp, 'v1.2.3-beta', reject=True)
    assert build(temp / 'repeat').read_bytes() == archive.read_bytes()
    digest = hashlib.sha256(archive.read_bytes()).hexdigest()
    assert archive.with_suffix('.zip.sha256').read_text() == f'{digest}  {archive.name}\n'
    tracked = subprocess.check_output(['git', 'ls-files', '-z', '--', '.'], cwd=SKILL)
    with ZipFile(archive) as package:
        expected = sorted('wild-designer/' + name for name in tracked.decode().split('\0') if name)
        assert package.namelist() == expected
        samples = [name for name in expected if name.endswith('/sample.jpg')]
        assert len(samples) == 60
        assert sum(len(package.read(name)) for name in samples) <= 60 * 900_000
        assert not any('/assets/' in name for name in expected), '安装包不应包含高清图库'
        for name in expected:
            assert package.read(name) == (SKILL.parent / name).read_bytes(), name
print('独立安装包、重复构建及 SHA256 检查通过')
