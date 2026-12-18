<h1 align="center">Wild Designer</h1>

<p align="center"><strong>Your personal AI visual designer</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="https://github.com/wildaxiang/wild-designer/releases/latest"><img src="https://img.shields.io/github/v/release/wildaxiang/wild-designer?style=flat-square&amp;label=release&amp;color=2563eb" alt="Latest release"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="42 styles"></a>
  <a href="LICENSE"><img src="docs/badges/license.svg" alt="Code and text: MIT"></a>
</p>

<p align="center">
  Start with an idea, a few lines of text, or a reference image.
</p>

<p align="center"><a href="https://wildaxiang.github.io/wild-designer/">Live gallery</a>　·　<a href="#quick-start">Quick start</a>　·　<a href="#examples">Examples</a>　·　<a href="README.md">简体中文</a></p>

## What can Wild Designer help with?

| Design task | How Wild Designer helps |
| --- | --- |
| **Personal branding** | Build a visual identity with avatars, characters, and profile banners |
| **Article illustrations** | Carry your visual style across article covers and illustrations |
| **Social posts and posters** | Draw inspiration from designs you like to create original layouts for your content |
| **Product image sets** | Analyze a reference listing and plan a full set of images around your product’s features |

## 42 visual styles

Click the overview to explore the gallery. Already have a design you love? Share it as a reference instead of picking a preset.

[![42 visual styles, each with an article cover, circular avatar, number, and English name](showcase/assets/overview/styles-en.webp)](https://wildaxiang.github.io/wild-designer/)

**[Browse all 252 examples →](https://wildaxiang.github.io/wild-designer/)**

Found a style you like? **Star** this repository to find it again when you start your next project.

## Quick start

**1. Ask your AI assistant to install Wild Designer.** If it supports skills, send it this prompt:

```text
Please install the entire skills/wild-designer directory from https://github.com/wildaxiang/wild-designer.
If it's already installed, don't overwrite it. Ask me before upgrading.
Check separately whether the skill loads and whether this environment supports local profiles. Don't read or write my profiles during these checks.
```

Or install from the command line:

```bash
npx skills add wildaxiang/wild-designer
```

**2. Describe your idea. Share a reference if you have one.**

> I write a book column called Slow Reads. I’d like a cat avatar that feels friendly but not childish. What style would you suggest?

> I like the clay texture in this reference. Use it for the cat avatar, then design a profile banner featuring the same cat.

**3. Save a default style (optional).** This requires support for local profiles.

> Save this as the default style for Slow Reads in this project.

Once your assistant confirms the save, start a new chat in the same project folder on the same device and ask:

> Design a cover for *A Bookshop in the Rain*. Use a dark background just this time.

## Examples

| Goal | What to ask |
| --- | --- |
| Choose a style | I write about tech. Compare three styles on one subject and recommend one. No images yet. |
| Design an avatar | Use 02 Minimal Ink for a book column. Use only pages and letters, no mascot. |
| Make a banner | Keep the white paws and notched ear from the cat avatar I attached. Try a new pose for an X profile banner. |
| Adapt a cover | Design a landscape WeChat cover and a portrait Xiaohongshu cover for “From Idea to Action.” Reposition the title for each. |
| Illustrate an article | Read this article, pick the passage that would benefit most from an illustration, and explain why. |
| Continue a design | Use the saved style for Slow Reads. Keep the character’s features but move the scene to a bookshop after the rain. |
| Plan a social post | Here’s my article and a post I like. Should I pair my character with a caption or use a carousel? Keep my wording intact. |
| Design a poster | I like this poster’s spacing and headline hierarchy. Use my product screenshot and launch copy to design a new poster. |
| Plan listing images | Here are my mug photos, specs, and screenshots of a reference listing. How can buyers judge size and grip? Suggest what to show, how to frame each shot, and which assets I still need. |

[See examples for all 42 styles (in Chinese)](docs/examples.md)

## FAQ

**Do I need to write prompts?** No. Tell your assistant what you want to make.

**What if I don’t have an image generator?** You can still get a design plan and prompts. To generate images, use an assistant with image generation and confirm usage rights, data sharing, and costs first.

**Am I limited to these 42 styles?** No. Share a reference, show your own work, or describe what you like. Your assistant can suggest a design that fits your content.

**Do I have to use the elephant?** No. Use your own photo or character, or try [just objects and type](showcase/wild-sketch/fold-cover-hd.png).

**How do I reuse a style?** Ask your assistant to save it. Once it confirms, start a new chat in the same project folder on the same device. Keep your original images; saving a style doesn’t back them up.

## Get involved

**Who’s using Wild Designer?** Designed something with Wild Designer? [Share your profile](https://github.com/wildaxiang/wild-designer/issues/new?template=creator.yml). Submissions are public. We review them before featuring selected creators.

[Suggest an idea](https://github.com/wildaxiang/wild-designer/issues) · [Contribute](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

## License

Code and text are licensed under [MIT](LICENSE). See [asset licensing](docs/assets.md) for images and other materials.
