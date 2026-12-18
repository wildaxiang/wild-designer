<h1 align="center">Wild Designer</h1>

<p align="center"><strong>Your personal AI designer</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="LICENSE"><img src="docs/badges/license.svg" alt="Code and text: MIT"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="42 styles"></a>
</p>

<p align="center">An AI design skill for creators.<br>Build a recognizable style from your avatar to your article illustrations.</p>

<p align="center"><a href="https://wildaxiang.github.io/wild-designer/">Live gallery</a>　·　<a href="#quick-start">Quick start</a>　·　<a href="#examples">Examples</a>　·　<a href="README.md">简体中文</a></p>

## Quick start

**1. Ask your AI assistant to install the skill.** Send this once:

```text
Read https://github.com/wildaxiang/wild-designer and install the Wild Designer skill locally. Keep any existing version and verify that the skill loads.
```

**2. Once it’s ready, describe what you want.** For example:

> Use 06 Clay World to design a cat avatar and a profile banner. Keep it friendly but not too childish.

**3. Keep a design you like (optional).**

> Save this as the default style for Slow Reads in this project.

Once saved, start a new chat in the same project and ask for a cover for *A Bookshop in the Rain*. Add “use a dark background just this time” to leave your defaults unchanged.

## 42 visual styles

Each set includes **an avatar, a profile banner, two covers (with and without text), a concept illustration, and a step-by-step illustration**. Open the gallery to search by number, zoom in, or copy a design brief.

[![42 visual styles, each with an article cover, circular avatar, number, and English name](showcase/assets/overview/styles-en.webp)](https://wildaxiang.github.io/wild-designer/)

**[Browse all 252 examples →](https://wildaxiang.github.io/wild-designer/)** · [Style guides by name](docs/styles.md)

Found a style you like? **Star** this repository to find it again when you start your next project.

## Examples

| Goal | What to ask |
| --- | --- |
| Choose a style | I write about tech. Compare three styles on one subject and recommend one. No images yet. |
| Design an avatar | Use 02 Minimal Ink for a book column. Use only pages and letters, no mascot. |
| Make a banner | Keep the white paws and notched ear from the cat avatar I attached. Try a new pose for an X profile banner. |
| Adapt a cover | Design a landscape WeChat cover and a portrait Xiaohongshu cover for “From Idea to Action.” Reposition the title for each. |
| Illustrate an article | Read this article, pick the passage that would benefit most from an illustration, and explain why. |
| Continue a design | Use the saved style for Slow Reads. Keep the character’s features but move the scene to a bookshop after the rain. |

[Compare all 42 styles with new briefs (Chinese)](docs/examples.md) · [Sizes and cropping](skills/wild-designer/references/platform-sizes.md) · [Revisions and rollback](skills/wild-designer/references/revision.md)

## FAQ

**Do I need to write image prompts?** No. Describe the purpose and your preferences. The assistant will prepare a design plan and prompts.

**Can I use it without an image generator?** Yes, for planning. The skill has no built-in image service, and the gallery doesn’t upload your photos. For finished images, request generation explicitly and confirm rights, external transfers, and costs first.

**Do I have to use the elephant?** No. Bring your own photo, character, or brand, or use just type and objects, as in [this reading column](showcase/wild-sketch/fold-cover-hd.png) and [34 Commercial Type](https://wildaxiang.github.io/wild-designer/#commercial-type).

**Do I need to choose a style again in a new chat?** When the assistant runs the skill in the same local project, it checks for a saved design first. It reuses a single match or asks which brand to use. Installing the skill does not import past chats.

**Where are designs saved?** [Local profiles](skills/wild-designer/references/profiles.md) live in `~/.wild-designer/`, outside the project. They do not sync across devices. Personal profiles require separate permission for cross-project use. Keep the original artwork: the profile stores only its path and checksum.

Automatic lookup and saving require Python 3.10+ and local file access. Otherwise, bring your [visual card](skills/wild-designer/templates/visual-card.md) and reference artwork.

## Get involved

What style would you like next, and what would you use it for? [Suggest a style on GitHub](https://github.com/wildaxiang/wild-designer/issues) or [contribute designs and tests](CONTRIBUTING.md).

[Changes](CHANGELOG.md) · [Tests](docs/testing.md) · [Product scope](docs/product.md)

## License

Original code, skill instructions, style guide text, templates, and documentation text are available under the [MIT License](LICENSE). Commercial use, modification, and redistribution are permitted. Keep the copyright and permission notices in copies or substantial portions.

**MIT does not cover images (including `sample.jpg`), character artwork, brand marks, fonts, or third-party materials.** Check [asset rights](docs/assets.md) before reusing artwork or redistributing the bundled skill with images.

Examples combine AI imagery, local illustration, and typesetting. They are not testimonials. Styles 09, 14, and 30 use synthetic imagery. Style 08 illustrates structure; 31–33 are toy and mecha concepts. Character and prop details may vary across scenes.
