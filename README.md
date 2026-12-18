<h1 align="center">Wild Designer</h1>

<p align="center"><strong>野生设计师 · 懂你风格的 AI 设计师</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="https://github.com/wildaxiang/wild-designer/releases/latest"><img src="https://img.shields.io/github/v/release/wildaxiang/wild-designer?style=flat-square&amp;label=release&amp;color=2563eb" alt="最新正式版"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="42 套视觉风格"></a>
  <a href="LICENSE"><img src="docs/badges/license.svg" alt="代码与文字：MIT"></a>
</p>

<p align="center">
  为创作者打造的 AI 设计 Skill<br>
  从头像、封面到文章配图，选出喜欢的风格，让 AI 在下一次创作时沿用。
</p>

<p align="center"><a href="https://wildaxiang.github.io/wild-designer/">在线风格册</a>　·　<a href="#快速开始">快速开始</a>　·　<a href="#使用示例">使用示例</a>　·　<a href="README.en.md">English</a></p>

## 快速开始

**1. 安装 Wild Designer。** 推荐让 AI 安装。复制下面的指令，发给支持安装 Skill 的 AI 助手：

```text
请从 https://github.com/wildaxiang/wild-designer 安装完整的 skills/wild-designer 目录。
如果已安装，不要覆盖，先问我是否升级。
请分别检查 Skill 能否加载、当前环境是否支持本地视觉档案。检查时不要读写我的档案。
```

习惯用终端？也可以在项目目录里通过 [skills.sh](https://www.skills.sh/wildaxiang/wild-designer/wild-designer) 安装，按提示选择安装范围和 AI 助手：

```bash
npx skills add wildaxiang/wild-designer
```

**2. 直接说需求。** 即使助手不支持本地档案，也能先做设计。

> 用 06 黏土立体，给我的读书专栏「慢读」设计一个猫咪头像和一张主页横幅。亲切一点，但不要太幼稚。

**3. 想长期沿用？保存为默认风格。** 这一步可选，需要助手支持本地档案。

> 把这版保存为「慢读」在这个项目里的默认风格。

助手确认保存成功后，在同一台设备、同一个项目目录里开新对话，直接说「给《雨天的书店》做张封面」就行。想临时换个感觉，可以加一句「这次用深色背景」，不会改掉默认风格。

## 42 套视觉风格

每套包含**头像、主页横幅、文章封面、无字封面、观点插画和步骤配图**。点击总览图进入风格册，按编号搜索、放大作品或复制设计指令。

[![42 套视觉风格总览：按 01–42 排列的文章封面、圆形头像与中文名称](showcase/assets/overview/styles-zh.webp)](https://wildaxiang.github.io/wild-designer/)

**[在线浏览全部 252 张作品 →](https://wildaxiang.github.io/wild-designer/)**　·　[按名称查看风格规范](docs/styles.md)

喜欢这本风格册？在仓库顶部点一下 **Star**，下次创作时就能从收藏里找到它。

## 使用示例

| 想做什么 | 直接告诉 AI |
| --- | --- |
| 选风格 | 我写技术随笔。用同一主题比较三种风格，推荐一种，先不出图。 |
| 做头像 | 用 02 极简黑白设计一个读书专栏头像，只用书页和字母，不要角色。 |
| 做横幅 | 保留我上传的猫咪头像里的白爪和缺耳，换个动作，做一张 X 主页横幅。 |
| 做封面 | 把《从想法到行动》分别做成公众号头图和小红书竖版封面，按画幅重排标题。 |
| 给文章配图 | 读完这篇文章，挑出最值得画的一段，告诉我为什么。 |
| 延续设计 | 沿用「慢读」的风格，保留角色特征，把场景换到雨后的书店。 |

[查看 42 套风格的使用示例](docs/examples.md) · [平台尺寸与裁切](skills/wild-designer/references/platform-sizes.md) · [修改与回退](skills/wild-designer/references/revision.md)

## 常见问题

**要自己写提示词吗？** 不用。说清楚用途和偏好，助手会整理设计方案和提示词。

**没有生图工具能用吗？** 可以先做方案。Skill 不内置生图服务，风格册也不会上传你的照片。需要成图时请明确要求生成，并先确认素材权限、外部传输范围和费用。

**必须用小象吗？** 不必。可以保留你自己的照片、角色或品牌，也可以像[「折页」封面](showcase/wild-sketch/fold-cover-hd.png)和 [34 商业字阶](https://wildaxiang.github.io/wild-designer/#commercial-type)那样只用物件和文字。

**新对话还要重新选风格吗？** 已保存时通常不用。助手调用 Skill 后会先查当前项目。只有一个品牌就直接沿用；有多个时，说「用慢读的风格」即可。想试试新方向，可以说「这次从零设计，不读档案」。[看完整示例](docs/examples.md#新对话继续上次的设计)

**保存风格会备份图片吗？** 不会。助手把你确认的风格、配色等偏好保存在本机 `~/.wild-designer/`，不写入项目。关联参考图时只记录文件位置和校验值，请保留原图。跨项目使用个人档案需要另行授权。

**为什么找不到上次的设计？** 安装不会导入旧对话。先确认助手上次已保存、这次打开的是同一个项目目录。自动读写需要 Python 3.10+ 和本地文件权限。换设备、移动项目或无法运行脚本时，可以让原助手整理一份[视觉卡](skills/wild-designer/templates/visual-card.md)，连同需要的参考图一起带到新环境。

## 参与项目

下一套风格，你想用来做什么？欢迎[在 GitHub 提建议](https://github.com/wildaxiang/wild-designer/issues)，或按[贡献指南](CONTRIBUTING.md)参与设计与测试。

[更新记录](CHANGELOG.md) · [验收与测试](docs/testing.md) · [产品范围](docs/product.md)

## 许可证

原创代码、Skill 规则、风格规范文本、模板和文档正文采用 [MIT 许可证](LICENSE)，允许商用、修改和再分发。分发副本或实质性部分时须保留版权与许可声明。

**MIT 不涵盖图片（包括 `sample.jpg`）、角色形象、品牌标识、字体或第三方素材。** 如需复用或分发含图的完整 Skill，请先核对[资产使用边界](docs/assets.md)。

案例包含 AI 生成、本地绘制与排版，不是客户评价。09、14、30 为合成概念影像；08 为结构示意，31–33 为玩具或机甲概念图。套图展示的是视觉风格，角色和道具细节可能随场景变化。
