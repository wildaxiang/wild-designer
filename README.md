<h1 align="center">Wild Designer</h1>

<p align="center"><strong>野生设计师 · 你的专属 AI 视觉设计师</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="https://github.com/wildaxiang/wild-designer/releases/latest"><img src="https://img.shields.io/github/v/release/wildaxiang/wild-designer?style=flat-square&amp;label=release&amp;color=2563eb" alt="最新正式版"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="42 套视觉风格"></a>
  <a href="LICENSE"><img src="docs/badges/license.svg" alt="代码与文字：MIT"></a>
</p>

<p align="center">
  从一个想法、一段文字或一张参考图开始。
</p>

<p align="center"><a href="https://wildaxiang.github.io/wild-designer/">在线风格册</a>　·　<a href="#快速开始">快速开始</a>　·　<a href="#使用示例">使用示例</a>　·　<a href="README.en.md">English</a></p>

## 可以帮你做什么？

| 设计场景 | Wild Designer 可以帮你 |
| --- | --- |
| **个人 IP** | 设计头像、角色与主页横幅，建立个人视觉形象 |
| **文章配图** | 延续你的视觉风格，设计文章封面与正文插画 |
| **图文与海报** | 参考喜欢的作品，结合你的内容重新设计与排版 |
| **电商套图** | 分析参考 Listing，结合商品特点规划整套视觉设计 |

## 42 套视觉风格

点击总览图，去风格册找灵感。已有喜欢的作品？也可以直接用它作参考，不必先选风格。

[![42 套视觉风格总览：按 01–42 排列的文章封面、圆形头像与中文名称](showcase/assets/overview/styles-zh.webp)](https://wildaxiang.github.io/wild-designer/)

**[在线浏览全部 252 张作品 →](https://wildaxiang.github.io/wild-designer/)**

喜欢这本风格册？在仓库顶部点一下 **Star**，下次创作时就能从收藏里找到它。

## 快速开始

**1. 让 AI 安装。** 把下面的指令发给支持安装 Skill 的 AI 助手：

```text
请从 https://github.com/wildaxiang/wild-designer 安装完整的 skills/wild-designer 目录。
如果已安装，不要覆盖，先问我是否升级。
请分别检查 Skill 能否加载、当前环境是否支持本地视觉档案。检查时不要读写我的档案。
```

或使用命令行安装：

```bash
npx skills add wildaxiang/wild-designer
```

**2. 说说你的想法，有参考图就一起发。**

> 我有个读书专栏叫「慢读」，想用猫咪做头像。希望亲切一点，但别太幼稚。你推荐什么风格？

> 我喜欢这张参考图的黏土质感。请用这种质感设计猫咪头像，再用同一只猫做一张主页横幅。

**3. 想长期沿用？保存为默认风格。** 这一步可选，需要助手支持本地档案。

> 把这版保存为「慢读」在这个项目里的默认风格。

助手确认保存后，下次在同一台设备、同一个项目目录里开新对话，直接说：

> 给《雨天的书店》做张封面，这次用深色背景。

## 使用示例

| 想做什么 | 直接告诉 AI |
| --- | --- |
| 选风格 | 我写技术随笔。用同一主题比较三种风格，推荐一种，先不出图。 |
| 做头像 | 用 02 极简黑白设计一个读书专栏头像，只用书页和字母，不要角色。 |
| 做横幅 | 保留我上传的猫咪头像里的白爪和缺耳，换个动作，做一张 X 主页横幅。 |
| 做封面 | 把《从想法到行动》分别做成公众号头图和小红书竖版封面，按画幅重排标题。 |
| 给文章配图 | 读完这篇文章，挑出最值得画的一段，告诉我为什么。 |
| 延续设计 | 沿用「慢读」的风格，保留角色特征，把场景换到雨后的书店。 |
| 排图文 | 这是我的文章和喜欢的小红书笔记。用我的角色，建议做一张封面配正文，还是拆成几页？先不改原文。 |
| 做海报 | 我喜欢这张海报的留白和标题层次。请用我的产品截图和发布文案设计一张新品海报。 |
| 规划商品套图 | 这是咖啡杯实拍、参数和参考 Listing 截图。买家怎么判断杯子有多大、好不好握？请逐张建议拍什么、怎么摆、还缺哪些素材。 |

[查看 42 套风格的使用示例](docs/examples.md)

## 常见问题

**需要自己写提示词吗？** 不用，直接告诉 AI 你想设计什么。

**没有生图工具能用吗？** 可以先拿到设计方案和提示词。实际出图需要助手支持图片生成，请先确认素材权限、传输范围和费用。

**只能用这 42 套风格吗？** 不限。发来喜欢的参考图、已有作品，或说说你的偏好，AI 会根据你的内容提出设计方案。

**必须用小象吗？** 不必。可以换成自己的照片或角色，也可以[只用物件和文字](showcase/wild-sketch/fold-cover-hd.png)。

**下次怎么沿用风格？** 请助手保存风格。确认保存成功后，在同一设备、同一项目目录里开新对话即可。保存风格不会备份图片，请保留原图。

## 参与项目

**谁在使用 Wild Designer？** 如果你用它做过设计，欢迎[提交你的主页](https://github.com/wildaxiang/wild-designer/issues/new?template=creator.yml)。投稿公开，审核后择优展示。

[提建议](https://github.com/wildaxiang/wild-designer/issues) · [贡献指南](CONTRIBUTING.md) · [更新记录](CHANGELOG.md)

## 许可证

代码与文字采用 [MIT 许可证](LICENSE)，图片及其他素材请参阅[素材授权说明](docs/assets.md)。
