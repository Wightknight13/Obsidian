# Markdown / Obsidian Syntax Cheat Sheet

| Command / Syntax                               | Effect                                  |
| ---------------------------------------------- | --------------------------------------- |
| # Heading 1                                    | Creates a top-level heading             |
| ## Heading 2                                   | Creates a second-level heading          |
| ### Heading 3                                  | Creates a third-level heading           |
| **bold**                                       | Makes text bold                         |
| *italic*                                       | Makes text italic                       |
| ~~strikethrough~~                              | Strikes through text                    |
| ==highlight==  == equal sings before and after | Highlights text (Obsidian specific)     |
| `inline code`                                  | Formats text as inline code             |
| ```code block```                               | Creates a multi-line code block         |
| - Item                                         | Creates a bullet point                  |
| 1. Item                                        | Creates a numbered list                 |
| - [ ] Task                                     | Creates an unchecked checkbox           |
| - [x] Task                                     | Creates a checked checkbox              |
| > Quote                                        | Creates a blockquote                    |
| ---                                            | Inserts a horizontal line               |
| [Text](URL)                                    | Creates a clickable external link       |
| ![Alt](image.png)                              | Embeds an image                         |
| [[Note Name]]                                  | Links to another note (Obsidian)        |
| [[Note#Heading]]                               | Links to a specific heading in a note   |
| [[Note\|Alias]]                                | Creates a link with custom display text |
| ![[Note]]                                      | Embeds another note                     |
| ![[image.png]]                                 | Embeds an image (Obsidian style)        |
| #tag                                           | Creates a tag                           |
| ^blockID                                       | Creates a block reference target        |
| [[Note^blockID]]                               | Links to a specific block               |
| %% hidden %%                                   | Adds a comment (not visible in preview) |
| > [!note]                                      | Creates a callout block (note)          |
| > [!warning]                                   | Creates a warning callout               |
| > [!tip]                                       | Creates a tip callout                   |
| --- (with blank lines above/below)             | Section divider                         |
| Two spaces + Enter                             | Forces a line break                     |

USe HTML code to resize an Image:

### Simple HTML

You will often find the need to reduce the size of an image or simply place it next to some text. Regular HTML syntax provides some additional flexibility.

- The `alt` field specifies the alternative text.
- The `src` field specifies the source url of the image.
- A `width` and/or `height` field can be used to specify the size in pixels.
- The `align` field allows setting a position (`left`, `right`)

```md
<img alt="Mona the Octocat" src="https://octodex.github.com/images/original.png"
width="200" align="right">
```
