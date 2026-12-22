# Personal Hazzat Project

## Date: November 12, 2026

## Author: Joseph Wannas

## Description

A web app for writing **Hazzat**, the notation used to learn Coptic Orthodox hymns. Hazzat marks are placed between the letters of the hymn text to show the transition points in the melody, such as notes, held notes, vibrations, rises and falls. This project lets you type a hymn in Coptic or English and add Hazzat marks using the official [Hazzat Font](https://www.hazzat.com/Fonts/HazzatFont) from hazzat.com.

🔗 **Live site:** <https://golden-vexy.github.io/Hazzat/>

> 🚧 This project is a work in progress.

## Features

- ✍️ **Input and output panels:** type the hymn on the left and see the formatted version on the right, updated as you type
- 🎼 **Hazzat toolbar:** tabs of mark buttons (regular, short, high and vibrated notes, extenders, tone, repeats and more), colour-coded to match the official Hazzat 2.0 keyboard map
- ⌨️ **On-screen Coptic keyboard:** the full Coptic alphabet, with shift (tap once for one capital, double-tap to lock) and a jinkim key
- 🔤 **Coptic typing mode:** type Coptic with your normal keyboard (`a` → ⲁ, `ph` → ⲫ, `ti` → ϯ), with the matching key shown on each on-screen key
- ⏩ **Coptic mode shortcut:** press **Alt+C** anywhere on the page to turn Coptic typing on and off
- ⌫ **Smart backspace:** deletes a jinkim before the letter beneath it, and splits a combination you just typed (ϯ → ⲧⲓ)
- ↩️ **Undo support:** Ctrl+Z works for everything you type, including the on-screen keyboard and the toolbar
- 💾 **Auto-save:** your hymn is saved in the browser as you type
- 🌗 **Light and dark themes:** follows your device setting and remembers your choice

## Writing Hazzat

Hazzat marks go inside square brackets, placed between the letters where the melody changes:

```
ⲉⲃⲟ[ca]ⲗ ϧⲉⲛ
```

Here `[ca]` means 3 regular notes, then change abruptly to the next letter. Tap the toolbar buttons to add marks: if the cursor is inside a `[ ]`, the mark is added to it; otherwise a new one is started. The characters inside the brackets follow the official key map on hazzat.com, so marks typed next to each other combine just as the help pages describe.

### Coptic typing keys

| Letter | Key | Letter | Key | Letter | Key |
| -------- | ----- | -------- | ----- | -------- | ----- |
| ⲁ | a | ⲓ | i | ⲣ | r |
| ⲃ | b | ⲕ | k | ⲥ | s |
| ⲅ | g | ⲗ | l | ⲧ | t |
| ⲇ | d | ⲙ | m | ⲩ | u |
| ⲉ | e | ⲛ | n | ϥ | f |
| ⲍ | z | ⲝ | x | ⲭ | c |
| ⲏ | ee | ⲟ | o | ⲯ | ps |
| ⲑ | th | ⲡ | p | ⲱ | w |
| ⲫ | ph | ϣ | sh | ϧ | kh |
| ϭ | ch | ϯ | ti | ϩ | h |
| ϫ | j | ◌̀ (jinkim) | \` | | |

Hold Shift for capitals. To type two letters that would otherwise combine (like ⲧⲓ), press **Backspace** right after the combination to split it back into two letters.

## Planned

- [x] Hazzat marks using the official Hazzat font key map
- [x] Auto-save hymns in the browser
- [x] Typing Coptic with the physical keyboard
- [ ] Vertical notation, once the Hazzat 2.0 font is available
- [ ] Automated tests and CI
- [ ] Saving and organizing multiple hymns
- [ ] Printing and exporting

## Built with

- HTML, CSS and JavaScript (no frameworks)
- [Noto Sans Coptic](https://fonts.google.com/noto/specimen/Noto+Sans+Coptic) for Coptic text
- [Hazzat Font](https://www.hazzat.com/Fonts/HazzatFont) for Hazzat marks
- GitHub Pages for hosting

## Running locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Golden-Vexy/Hazzat.git
   ```

2. Open the folder in VS Code.
3. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

## Project structure

```
├── fonts/
│   └── hazzat1_10a.ttf   # Hazzat Font v1.10a
├── index.html            # Page structure
├── style.css             # Layout, themes, keyboard and toolbar styling
└── script.js             # Themes, live preview, Coptic keyboard and Hazzat toolbar
```

## Credits

- Hazzat marks use the [Hazzat Font](https://www.hazzat.com/Fonts/HazzatFont) (v1.10a), freeware shared by hazzat.com for teaching Coptic hymns.
