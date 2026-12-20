<h1 align="center">Wild Designer</h1>

<p align="center"><strong>Your personal AI visual designer</strong></p>

<p align="center">
  <a href="https://github.com/wildaxiang/wild-designer"><img src="docs/badges/star.svg" alt="Star on GitHub"></a>
  <a href="https://github.com/wildaxiang/wild-designer/releases/latest"><img src="https://img.shields.io/github/v/release/wildaxiang/wild-designer?style=flat-square&amp;label=release&amp;color=2563eb" alt="Latest release"></a>
  <a href="docs/styles.md"><img src="docs/badges/styles.svg" alt="60 styles"></a>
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
| **Product image sets** | Use a product page as a reference to design a set of images that highlight your product’s features |

## 60 visual styles

Not sure which style to use? Browse the [online gallery](https://wildaxiang.github.io/wild-designer/) for inspiration.

Compare [45 Quiet Glow](skills/wild-designer/styles/quiet-glow/sample.jpg) and [60 Absurd Dream](skills/wild-designer/styles/absurd-dream/sample.jpg): one tells a story with a light in the rain, the other with a cloud balanced on a trunk. Use a copy that includes styles 43–60; packages through v1.2.1 do not include these 18 styles.

Already have a design you love? Send it to your AI assistant as a reference. You’re not limited to these 60 styles.

[![60 visual styles, each with an article cover, circular avatar, number, and English name](showcase/assets/overview/styles-en.webp)](https://wildaxiang.github.io/wild-designer/)

**[Browse all 360 examples →](https://wildaxiang.github.io/wild-designer/)**

Found a style you like? **Star** this repository to find it again when you start your next project.

## Quick start

**1. Ask your AI assistant to install Wild Designer.** If it supports skills, send it this prompt:

```text
Please install the entire skills/wild-designer directory from https://github.com/wildaxiang/wild-designer.
Use the scope I specify. Otherwise, default to a project-level install when there is a clear project, and tell me the target path before installing. If there is no clear project or the host doesn't support project-level installation, ask me first; don't install globally by default.
Check for existing project-level and global versions first. If either exists, report its location and ask how to proceed. Don't overwrite, delete, or automatically install a duplicate.
Report installation files, actual skill loading, image viewing and generation/editing, and local profile capabilities separately; label anything untested. Don't read or write my profiles, upload files, or generate images just to check. Once the available information is sufficient, proceed with the actual task without repeating a questionnaire.
```

Or install from the command line:

```bash
npx skills add wildaxiang/wild-designer
```

**2. Describe your idea. Share a reference if you have one.**

After you choose a style, the assistant first reviews its six example types, then opens the original for your task. Borrowing a style does not automatically copy its example character. For a subtle edit, identify the original and what should change. Starting with v1.2.0, the skill includes a labeled six-image preview for offline style calibration; v1.1.0 and earlier packages have opinion-only samples. The contact sheet is not an editing master: detailed inspection or subtle edits still require the corresponding full-size original online. If it cannot be viewed, the assistant should ask for it rather than call a text-only redraw a subtle edit.

> I write a book column called Slow Reads. I’d like a cat avatar that feels friendly but not childish. What style would you suggest?

> I like the clay texture in this reference. Use it for the cat avatar, then design a profile banner featuring the same cat.

**3. Save a default style (optional).**

> Save this as the default style for Slow Reads in this project.

Once your assistant confirms the save, start a new chat in the same project folder on the same device and ask:

> Design a cover for *A Bookshop in the Rain*. Use a dark background just this time.

## Examples

Use these examples as written or adapt them to your project. Attach any images or text you want your assistant to use.

| Goal | Try saying |
| --- | --- |
| Choose a style | What would work for the cover of my article “A Programmer’s Desk”? Compare three styles and recommend one. No need to draw anything yet. |
| Design an avatar | Make an avatar for my book column. I like [02 Minimal Ink](https://wildaxiang.github.io/wild-designer/#minimal-ink). Just use book pages and the letter M. |
| Make a profile banner | For my X banner, draw the cat from my avatar napping on a stack of books. Keep the white paws and the little notch in one ear. |
| Adapt a cover for different platforms | Design two covers for “From Idea to Action”: landscape for WeChat and portrait for Xiaohongshu. Keep the style consistent and make the title stand out on both. |
| Illustrate an article | I only want one illustration for this article. Where would you put it, what would you draw, and why? |
| Keep the same style | Use the Slow Reads style again. This time, put the same cat by a bookshop window looking out at the street after the rain. |
| Post on Xiaohongshu | Here’s my article and a post I like. Should I use one cover image with the text below it or split the piece into images people can swipe through? Don’t rewrite it yet. |
| Design a launch poster | I like this poster’s bold headline and simple layout. Design a launch poster using my product screenshot and this description. |
| Design a set of product images | Here are photos of my mug and its dimensions. Use this product page screenshot as a reference. Highlight the mug’s shape in the main image and show its dimensions and handle details in the others. Which photos and text would you use for each image, and how would you lay them out? |

[See examples for all 60 styles (in Chinese)](docs/examples.md)

## FAQ

**Do I need to know how to write prompts?**<br>
No. Just describe what you want in your own words: “I’d like a simple cat avatar for my book column.”

**What if my AI assistant can’t generate images?**<br>
Ask it for a design idea and a prompt you can use in an image generator. Before generating anything, check that you have permission to use the materials, which files will be shared with whom, and what it will cost.

**Do I have to pick one of the 60 styles?**<br>
No. Share an image you like or describe the look you want, such as “colored pencil on paper.” You don’t need to know the name of the style.

**Can I replace the elephant in the examples?**<br>
Yes. Try a photo of yourself, your pet, or a character you designed. You can also use [just objects and text](showcase/wild-sketch/fold-cover-hd.png).

**How do I keep the same style for future illustrations?**<br>
Once you like the style, say, “Remember this style for future illustrations in my book column.” Wait for your assistant to confirm it’s saved. Next time, start a new chat in the same project folder on the same device and describe what you want to illustrate.

**How do I keep my newsletter layout and just change the content?**

- **When you finish an issue**, say, “Remember these images and this layout as ‘Slow Reads Weekly.’” Wait for your assistant to confirm it’s saved.
- **For the next issue**, send the new content and say, “Use the ‘Slow Reads Weekly’ layout for this issue.”

Keep the images and layout files where they are. Your assistant doesn’t back them up and may not find them if you move or delete them.

## Get involved

**Want to showcase your work?** If you’ve designed something with Wild Designer, [submit your profile](https://github.com/wildaxiang/wild-designer/issues/new?template=creator.yml) so more people can discover your work. Submissions are public. We review them before featuring selected creators.

[Suggest an idea](https://github.com/wildaxiang/wild-designer/issues) · [Contribute](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

## License

Code and text are licensed under [MIT](LICENSE). See [asset licensing](docs/assets.md) for images and other materials.
