<h1 align="center">Wild Designer</h1>

<p align="center"><strong>野生设计师 · 你的专属 AI 视觉设计师</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="https://github.com/wildaxiang/wild-designer/releases/latest"><img src="https://img.shields.io/github/v/release/wildaxiang/wild-designer?style=flat-square&amp;label=release&amp;color=2563eb" alt="最新正式版"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="60 套视觉风格"></a>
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
| **电商套图** | 参考商品详情页，结合你的商品特点设计整套商品图 |

## 60 套视觉风格

还没想好用什么风格？去 [在线风格册](https://wildaxiang.github.io/wild-designer/) 找找灵感。

想看同一种情绪怎么画？对比 [45 微光绘本](skills/wild-designer/styles/quiet-glow/sample.jpg)与 [60 荒诞梦游](skills/wild-designer/styles/absurd-dream/sample.jpg)，一个靠雨夜里的一盏灯，一个靠鼻尖上的一片云。43–60 需使用包含这些风格的新版目录，v1.2.1 及更早的安装包不含这 18 套。

已经有喜欢的作品？直接把参考图发给 AI，不必从这 60 套风格里选。

[![60 套视觉风格总览：按 01–60 排列的文章封面、圆形头像与中文名称](showcase/assets/overview/styles-zh.webp)](https://wildaxiang.github.io/wild-designer/)

**[浏览全部 360 张作品 →](https://wildaxiang.github.io/wild-designer/)**

喜欢这本风格册？在仓库顶部点一下 **Star**，下次创作时就能从收藏里找到它。

## 快速开始

**1. 让 AI 安装。** 把下面的指令发给支持安装 Skill 的 AI 助手：

```text
请从 https://github.com/wildaxiang/wild-designer 安装完整的 skills/wild-designer 目录。
优先按我指定的范围安装；未指定时，有明确项目就默认项目级，执行前告知目标路径。没有明确项目或宿主不支持项目级安装时，先问我，不自动全局安装。
先检查项目级和全局级是否已有版本；如有，说明位置并问我如何处理，不覆盖、不删除，也不自动重复安装。
请分别报告安装文件、Skill 实际加载、读图与生图/编辑、本地视觉档案的能力状态，未测就注明。检查时不要读写我的档案、上传或生图；资料足够就继续实际任务，不重复问卷。
```

或使用命令行安装：

```bash
npx skills add wildaxiang/wild-designer
```

**2. 说说你的想法，有参考图就一起发。**

选定风格后，助手会先看该套六类作品，再重点查看本次用途原图；只借风格不会自动套用示例角色。想在某张作品上微调，请指明原图和要改的部分。v1.2.0 起附带有用途标签的六图预览，可离线理解共同风格；v1.1.0 及更早的安装包仍是观点样张。缩图拼版不是编辑母版；辨认细节或微调仍需联网打开对应单张原图，无法读取时请你补图，不把文字重画当作微调。

> 我有个读书专栏叫「慢读」，想用猫咪做头像。希望亲切一点，但别太幼稚。你推荐什么风格？

> 我喜欢这张参考图的黏土质感。请用这种质感设计猫咪头像，再用同一只猫做一张主页横幅。

**3. 把喜欢的风格设为默认风格（可选）。**

> 把这版保存为「慢读」在这个项目里的默认风格。

助手确认保存后，下次在同一台设备、同一个项目目录里开新对话，直接说：

> 给《雨天的书店》做张封面，这次用深色背景。

## 使用示例

下面的例子可以直接用，也可以按自己的需求改一改。有图片或文章，就一起发给 AI。

| 想做什么 | 可以这样说 |
| --- | --- |
| 选风格 | 《程序员的桌面》这篇文章的封面可以怎么画？帮我比较三种风格，推荐一种，先不用画。 |
| 设计头像 | 给我的读书专栏做个头像。我喜欢 [02 极简黑白](https://wildaxiang.github.io/wild-designer/#minimal-ink)，只用书页和字母 M 就好。 |
| 做主页横幅 | 把头像里的猫画到我的 X 主页横幅上，让它趴在书堆上打盹。别忘了它的白爪子和耳朵上的小缺口。 |
| 适配不同平台 | 给《从想法到行动》做两版封面：公众号用横版，小红书用竖版。两版风格要一致，标题都要醒目。 |
| 给文章配图 | 这篇文章只想配一张图。你会放在哪一段？画什么？为什么？ |
| 沿用上次的风格 | 这次还用「慢读」的风格。让上次那只猫坐在书店窗边，看着雨后的街道。 |
| 发小红书 | 这是我的文章和一篇我喜欢的笔记。你觉得用一张封面配正文好，还是做成几张可以滑着看的图？先别改原文。 |
| 做新品海报 | 我喜欢这张海报的大标题和简洁的排版。请用我的产品截图和这段介绍设计一张新品海报。 |
| 设计商品套图 | 这是我的咖啡杯照片和尺寸。参考这张商品页截图，帮我设计一套商品图。主图突出杯子的外形，详情图展示尺寸和杯柄细节。每张图用哪张照片、配什么文字、怎么排版？ |

[查看 60 套风格的使用示例](docs/examples.md)

## 常见问题

**不会写提示词，也能用吗？**<br>
能。像平时聊天一样说就行，比如：「我想给读书专栏做个头像，喜欢猫，画得简单一点。」

**我的 AI 助手不能生成图片，怎么办？**<br>
可以先让它帮你想方案、写好提示词，再把提示词交给能生成图片的工具。使用前，先确认你有权使用这些素材，再了解工具会把哪些文件上传到哪里、怎么收费。

**只能从这 60 套风格里选吗？**<br>
不用。把喜欢的图片发给 AI，或者说说你想要的感觉，比如「像用彩铅画在纸上」。不需要知道风格叫什么。

**示例里的小象可以换掉吗？**<br>
可以换成你的照片、宠物或自己设计的角色，也可以[只用物件和文字](showcase/wild-sketch/fold-cover-hd.png)。

**下次配图，怎么让 AI 继续用我喜欢的风格？**<br>
选好风格后，告诉 AI：「记住这个风格，以后给我的读书专栏配图就用它。」等 AI 确认已保存，下次在同一台设备、同一个项目文件夹里开新对话，直接说想画什么就行。

**每期周报都用同一套排版，怎么只换内容？**

- **这期定稿后**，对 AI 说：「帮我记住这套图片和排版，叫它『慢读周报』。」等 AI 确认已保存。
- **做下一期时**，把新内容发给 AI，说：「按『慢读周报』的排版做新一期。」

请把图片和排版文件留在原处。AI 不会替你备份，移动或删除后可能找不到原件。

## 参与项目

**想展示你的作品？** 如果你用 Wild Designer 做过设计，欢迎[提交你的主页](https://github.com/wildaxiang/wild-designer/issues/new?template=creator.yml)，让更多人看到你的创作。投稿内容公开，审核后择优展示。

[提建议](https://github.com/wildaxiang/wild-designer/issues) · [贡献指南](CONTRIBUTING.md) · [更新记录](CHANGELOG.md)

## 许可证

代码与文字采用 [MIT 许可证](LICENSE)，图片及其他素材请参阅[素材授权说明](docs/assets.md)。
