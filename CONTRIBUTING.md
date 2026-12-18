# 参与 Wild Designer

欢迎先提出真实问题：卡在哪个创作任务、原来怎样解决、希望省掉哪一步？不必提供私人文章、客户原图或 API 密钥。可在仓库的 Issues 提出问题，或在 Pull Request 中说明改动与验证结果。请确认你有权按 [MIT](LICENSE) 贡献代码与文字；图片、字体、品牌标识和第三方素材需单独说明来源与权限，勿提交未经授权的内容。

## 改动边界

- `skills/wild-designer/` 是用户安装的全部内容。通用能力不能依赖作者、站点、特定模型、字体或仓库外资源。
- `showcase/` 是读者界面。只让读者选择风格和用途，专业判断由 Skill 处理。保留键盘与触屏操作、复制降级、图片比例和离线浏览。
- `docs/` 记录证据、验证、授权边界。区分已测结果、示例和假设。`output/` 是本地工作资料，勿提交。

## 修改视觉档案流程

- 先对照[使用边界](docs/product.md#视觉档案的使用边界)、[助手规则](skills/wild-designer/references/profiles.md)和[随包脚本](skills/wild-designer/scripts/profile.py)。区分助手应遵守的授权规则、脚本实际校验和宿主提供的文件权限。无脚本环境仍要能使用当前资料和视觉卡。
- 调整安装或延续流程时，同步中英文 README、风格册帮助与复制指令、使用示例和[复测步骤](docs/testing.md#视觉档案复测)。只用临时目录和虚构品牌测试，禁止提交个人档案、原图路径或真实会话输出。

## 增加一个风格

1. 先说明它与现有风格的差异，至少能从剪影、笔触、材质、空间或色版中指出两处。仅更换配色不必新建风格。
2. 在 `skills/wild-designer/styles/<slug>/` 增加 `STYLE.md` 和获准使用的 `sample.jpg`，说明风格要点、如何保留用户形象、文字排版、反例和应用示例。校准图取自观点插画，应用示例另写新主题，不要求所有风格都去掉角色。更新入口路由表。
3. 用同一创作任务制作头像、横幅、中文封面、无字封面、观点和流程六图。在 `showcase/gallery.js` 为每套填写实际封面主标题、画面说明、观点和步骤图注；正文另备两张 16:9 展示版。同步更新中英文 README、[作品索引](docs/styles.md)、[使用示例](docs/examples.md)、[来源记录](docs/assets.md)和测试清单。[筛选标签](showcase/discovery.js)与作品清单分离：按画面补充 `moods`、`topics` 中的编号。未打标签不阻塞全部风格浏览，切勿重排既有编号。新图保留原始比例，禁止把小图放大后标记为原生高清。
4. 执行 [测试指南](docs/testing.md)，附实际测试环境、前后差异、未测项。未经同意不把个人素材发到外部工具。

## 静态风格册

[在线风格册](https://wildaxiang.github.io/wild-designer/)由 [Pages 工作流](.github/workflows/pages.yml)发布。`showcase/index.html` 是站点首页，访问地址不含 `/showcase/`。详情使用 `#风格目录名`，无需服务器重写。

1. 首次发布前核对[素材权限](docs/assets.md)，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 推送到 `main` 后自动检查并部署。如果先推送再启用 Pages，在 **Actions → Deploy gallery to GitHub Pages → Run workflow** 选择 `main` 手动运行。
3. 只发布 `showcase/` 内的内容。不要将私人资料、未授权素材或测试文件放入该目录。部署后按[预检清单](docs/testing.md)核对首页和详情链接。

替换图片时保留目录、文件名和画幅，按[图文核对清单](docs/testing.md#换图后的图文核对)检查 `matched/` 校色副本、正文 `-display.webp`、Skill 校准图和相关图注。索引与风格示例表沿用图库编号和名称，索引大图按图库实际路由链接。七张索引拼版需单独维护，总览脚本不会更新它们。中英文 README 的总览只排版风格册现有作品，不单独绘制；总览链接到风格册首页，单套案例链接到详情。按[验收指南](docs/testing.md)从项目子路径复测，发布前核对[素材权限](docs/assets.md)。

## 提交前

运行 `sh tests/validate.sh`、`git diff --check` 和 `git diff --cached --check`，确认两份 `LICENSE` 保持一致，检查新增图片是否含敏感元数据、署名与授权是否完备。建议每次只解决一个明确的读者问题，并提供最短复现输入。

## 更新中英文总览

在仓库根目录执行 `python3 -I scripts/build-style-poster.py`。需 Python 3.10+、支持 WebP 的 Pillow、Node.js、Fontconfig（`fc-match`）和 librsvg（`rsvg-convert`）。中文优先 Noto Serif CJK SC、Source Han Serif SC，其次宋体；英文和编号优先 STIX Two Text，亦支持 Liberation Serif、DejaVu Serif。字体不随仓库分发。

脚本读取 `showcase/gallery.js` 的风格顺序、名称及图片路由，按每行三套排版。校色、换图、调整名称或新增风格后重新运行；若重构 `gallery.js` 的数据区或图片路由，请同步检查脚本的 `gallery()`。对照图库核对首尾、长名称与校色图，更新 README 中的数量及替代文字。

- `showcase/assets/overview/styles-{zh,en}.webp`：README 展示文件，随对应内容一起维护。
- `output/posters/styles-{zh,en}.{svg,png}`：本地母版和高清图，不提交。SVG 逐套分组，内嵌位图，文字保留为文本；换设备需安装相同字体。重新生成将替换同名导出，手工编辑前请另存副本。长期修改请调整风格册数据或脚本布局参数。
