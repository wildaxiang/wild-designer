# 参与 Wild Designer

遇到问题或想增加一种风格？在 [Issues](https://github.com/wildaxiang/wild-designer/issues) 里说清楚你想做什么、卡在哪一步、希望看到什么结果。用虚构示例就好，不要附上私人文章、客户原图、个人档案或密钥。

## 先确定改哪里

| 任务 | 入口 | 需要保留的能力 |
| --- | --- | --- |
| 调整设计流程 | [Skill 入口](skills/wild-designer/SKILL.md) | 单独安装 `skills/wild-designer/` 即可使用，不依赖站点、特定作者、字体或生图服务 |
| 修改本地视觉档案 | [档案规则](skills/wild-designer/references/profiles.md)和[脚本](skills/wild-designer/scripts/profile.py) | 遵守[授权与品牌边界](docs/product.md#视觉档案的使用边界)；无法运行脚本时仍可用视觉卡 |
| 修改风格册 | [页面](showcase/index.html)、[作品数据](showcase/gallery.js)、[筛选标签](showcase/discovery.js) | 离线浏览、键盘与触屏操作、复制失败时手动复制 |
| 替换图片或调整排字 | [图片同步检查](docs/testing.md#图片同步检查) | 保留原稿，核对网页、文档、拼图和 Skill 的衍生图 |

调整安装或档案流程时，同步中英文 README、风格册帮助与复制指令、使用示例和[档案复测](docs/testing.md#视觉档案复测)。只用临时目录和虚构品牌测试。

## 增加一种风格

1. **说明差异。** 从剪影、笔触、材质、空间或色版中指出至少两处与现有风格的区别。只换配色不必新增风格。
2. **编写风格卡。** 在 `skills/wild-designer/styles/<slug>/` 增加 `STYLE.md` 和获准使用的 `sample.jpg`，更新 Skill 入口路由。写明识别特征、排字、反例和保留用户形象的方法。校准图为按网站当前选版生成的带用途标签六图预览，应用示例另选新主题。
3. **补齐作品。** 围绕同一任务制作头像、横幅、有字封面、无字封面、观点图和步骤图。保留原始比例，正文两图另备 16:9 展示版。按实际作品填写标题和图注，在 `moods`、`topics` 中补充编号，不重排已有编号。
4. **同步入口。** 更新[作品索引](docs/styles.md)、[使用示例](docs/examples.md)、双语 README、风格数量徽章 `docs/badges/styles.svg` 和测试清单。来源或许可有变化时更新[素材说明](docs/assets.md)。

## 更新图片与预览

封面、头像、编号或名称变化后，在仓库根目录运行 `python3 scripts/build-style-poster.py`。该命令按风格册实际选图同时重建双语 README 总览、作品索引分组拼图和校验指纹。六类原图、选版或风格名称变化后，另运行 `python3 scripts/build-style-samples.py` 重建本地六图预览与指纹。其他衍生图仍需[逐项核对](docs/testing.md#图片同步检查)。

## 提交前

```sh
sh tests/validate.sh
git diff --check
git diff --cached --check
```

- 按[验收指南](docs/testing.md)复测受影响的场景。在 Pull Request 里写明复现方法、改动前后差异、测试环境和未测项。用户能感知的变化写入[更新记录](CHANGELOG.md)。
- 确认有权按 [MIT](LICENSE) 贡献代码和文字。图片、字体、品牌标识及第三方素材须单独说明来源与授权。检查图片元数据，不提交 `output/`、私人资料或未经授权的素材。

## 发布风格册

[Pages 工作流](.github/workflows/pages.yml)在推送到 `main` 后先检查，再部署 `showcase/`。首次配置时在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。需要手动部署时，在 Actions 中选择对应工作流的 `main` 分支。

[线上首页](https://wildaxiang.github.io/wild-designer/)路径不含 `/showcase/`，详情使用 `#风格目录名`。发布前后按[风格册预检](docs/testing.md#风格册与-github-pages-预检)验证子路径、详情和复制操作。
