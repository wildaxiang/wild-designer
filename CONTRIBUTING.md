# 参与 Wild Designer

欢迎先提出真实问题：卡在哪个创作任务、原来怎样解决、希望省掉哪一步？不必提供私人文章、客户原图或 API 密钥。可在仓库的 Issues 提出问题，或在 Pull Request 中说明改动与验证结果。请确认你有权按 [MIT](LICENSE) 贡献代码与文字；图片、字体、品牌标识和第三方素材需单独说明来源与权限，勿提交未经授权的内容。

## 改动边界

- `skills/wild-designer/` 是用户安装的全部内容。通用能力不能依赖作者、站点、特定模型、字体或仓库外资源。
- `showcase/` 是读者界面。只让读者选择风格和用途，专业判断由 Skill 处理。保留键盘与触屏操作、复制降级、图片比例和离线浏览。
- `docs/` 记录证据、验证、授权边界。区分已测结果、示例和假设。`output/` 是本地工作资料，勿提交。

## 增加一个风格

1. 先说明它与现有画法的差异，至少能从剪影、笔触、材质、空间或色版中指出两处。仅更换配色不必新建风格。
2. 在 `skills/wild-designer/styles/<slug>/` 增加 `STYLE.md` 和获准使用的 `sample.jpg`，说明固定画法、身份迁移、文字、反例和无角色示例。更新入口路由表。
3. 用同一创作任务制作头像、横幅、中文封面、无字封面、观点和流程六图。同步更新 `showcase/gallery.js`、中英文 README、[作品索引](docs/styles.md)、[使用示例](docs/examples.md)、[来源记录](docs/assets.md)和测试清单。[筛选标签](showcase/discovery.js)与作品清单分离：按画面补充 `moods`、`topics` 中的编号。未打标签不阻塞全部风格浏览，切勿重排既有编号。新图保留原始比例，禁止把小图放大后标记为原生高清。
4. 执行 [测试指南](docs/testing.md)，附实际测试环境、前后差异、未测项。未经同意不把个人素材发到外部工具。

## 静态风格册

[在线风格册](https://wildaxiang.github.io/wild-designer/)由 [Pages 工作流](.github/workflows/pages.yml)发布。`showcase/index.html` 是站点首页，访问地址不含 `/showcase/`。详情使用 `#风格目录名`，无需服务器重写。

1. 首次发布前核对[素材权限](docs/assets.md)，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 推送到 `main` 后自动检查并部署。如果先推送再启用 Pages，在 **Actions → Deploy gallery to GitHub Pages → Run workflow** 选择 `main` 手动运行。
3. 只发布 `showcase/` 内的内容。不要将私人资料、未授权素材或测试文件放入该目录。部署后按[预检清单](docs/testing.md)核对首页和详情链接。

替换图片时保留目录、文件名和画幅，同时检查正文原图与 `-display.webp`、Skill 校准图是否需要同步。中英文 README 的总览只排版风格册现有作品，不单独绘制；总览链接到风格册首页，单套案例链接到详情。按[验收指南](docs/testing.md)从项目子路径复测，发布前核对[素材权限](docs/assets.md)。

## 提交前

运行 `python3 -I tests/check.py`、`git diff --check` 和 `git diff --cached --check`，确认两份 `LICENSE` 保持一致，检查新增图片是否含敏感元数据、署名与授权是否完备。建议每次只解决一个明确的读者问题，并提供最短复现输入。

## 更新中英文总览

在仓库根目录执行 `python3 -I scripts/build-style-poster.py`。需 Python 3.10+、支持 WebP 的 Pillow、Node.js、Fontconfig（`fc-match`）和 librsvg（`rsvg-convert`）。中文优先 Noto Serif CJK SC、Source Han Serif SC，其次宋体；英文和编号优先 STIX Two Text，亦支持 Liberation Serif、DejaVu Serif。字体不随仓库分发。

脚本读取 `showcase/gallery.js` 的风格顺序、名称及图片路由，按每行三套排版。校色、换图、调整名称或新增风格后重新运行；若重构 `gallery.js` 的数据区或图片路由，请同步检查脚本的 `gallery()`。对照图库核对首尾、长名称与校色图，更新 README 中的数量及替代文字。

- `showcase/assets/overview/styles-{zh,en}.webp`：README 展示文件，随对应内容一起维护。
- `output/posters/styles-{zh,en}.{svg,png}`：本地母版和高清图，不提交。SVG 逐套分组，内嵌位图，文字保留为文本；换设备需安装相同字体。重新生成将替换同名导出，手工编辑前请另存副本。长期修改请调整风格册数据或脚本布局参数。
