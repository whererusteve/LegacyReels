# Legacy Reels website (working draft)

Plain HTML and CSS. No build tools, no database. Every page is a single file you can open in a browser by double-clicking it.

## What's in this folder

| Item | What it is |
|---|---|
| `index.html` | Home page. Every other `.html` file is one page of the site. |
| `css/style.css` | All the styling: colours, fonts, spacing. Colours live at the very top. |
| `fonts/` | The two typefaces, stored with the site so visitors aren't tracked by a font service. |
| `js/site.js` | Small helpers: menu button on phones, text-size buttons, click-to-play videos, draft forms. The site still works if this file fails. |
| `images/` | Placeholder photos. See `IMAGES.md` for what each should show and how to swap them. |
| `IMAGES.md` | The image list. |

## How to write copy into a page

1. Open a page (for example `about.html`) in a text editor. VS Code is free and colour-codes HTML, which makes it much easier to read.
2. Search for `copy-note`. Each one is a dashed "Steve writes" box. It tells you the purpose, the reader's question, and a rough word count.
3. Replace the whole `<div class="copy-note" ...> ... </div>` with your text in paragraph tags:

```html
<p>Your first paragraph.</p>
<p>Your second paragraph.</p>
```

4. Grey bracketed text like `[Tier 1 name]` is a placeholder for a short phrase. Replace the whole `<span class="ph">[...]</span>` with your words.

**What's happening here:** HTML is just text wrapped in labels called tags. `<p>` starts a paragraph and `</p>` ends it. `<h2>` is a section heading. The tags tell the browser (and screen readers) what each piece of text *is*; the CSS file decides how it *looks*. That separation is why you can rewrite every word without touching the design.

## Things that repeat on every page

The header, phone line and footer are copied into every page. If you change the phone number, menu or footer, change it in every `.html` file. In VS Code: **Edit > Replace in Files** does all of them at once. (When the site moves to WordPress, these become one shared template.)

To find them: search for `[Phone number]`, `tel:+16045550100`, and `[email address]`.

## Before launch checklist

- [ ] Delete the draft banner (search `DRAFT banner` in each page) and the `/* 5. DRAFT-ONLY STYLES */` block at the end of `style.css` once no notes remain
- [ ] Replace every `copy-note` and `[placeholder]`
- [ ] Real photos in `images/`, with real `alt` text
- [ ] Connect the two forms (`contact.html`, `care-talks.html`) to a form service: set `action="..."` and remove `data-draft="true"`
- [ ] Add each film's Vimeo number to `data-vimeo-id=""`, and upload captions to Vimeo
- [ ] Add the domain to the `canonical` line in each page head
- [ ] Lawyer review of `privacy.html` and `terms.html`
- [ ] Run each page through WAVE (wave.webaim.org) for an accessibility check

## Putting it online with GitHub Pages (free)

1. Create a free account at github.com.
2. Click **New repository**. Name it `legacy-reels`. Set it to **Public** (GitHub Pages is free for public repositories). Click **Create repository**.
3. On the new repository page, click **uploading an existing file**, then drag in *everything inside this folder* (not the folder itself). Click **Commit changes**.
4. Go to **Settings > Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
5. After a minute or two, the page shows your site address, something like `https://yourname.github.io/legacy-reels/`.

To update later: open the file on GitHub, click the pencil icon, edit, **Commit changes**. Or install **GitHub Desktop**, which syncs a folder on your Mac with one button.

**Adding your domain later:** buy the domain, then in **Settings > Pages > Custom domain** type it in. GitHub shows the DNS records to add at your registrar, and gives you free HTTPS.

**Note on privacy:** a public repository means anyone can read the site's source files. That's normal for a website (the pages are public anyway), but never put client files, forms responses or private notes in this folder.

## Design notes

- Body text is 20px by default, with buttons for 22px and 24px. All spacing scales with it.
- Palette ("Evergreen"): deep pine, sage, soft stone, with coral as the accent. Coral always carries dark text, never white.
- Colours meet WCAG 2.2 AA contrast in light and dark mode. If you change a colour at the top of `style.css`, check it at webaim.org/resources/contrastchecker (aim for 4.5:1 or higher against the background).
- Fonts: Fraunces for headings (a soft, contemporary serif), Atkinson Hyperlegible for reading. Atkinson was designed by the Braille Institute for low-vision readers.
- Videos never autoplay and load nothing from Vimeo until someone presses Play.
