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

## How copy gets onto the site

This GitHub repository is the master copy of the site. Don't upload files from an older folder on your computer: the web uploader can't delete files, so old versions creep back in.

1. Steve writes in the Google Doc "Legacy Reels: launch copy".
2. Claude reads it, gives feedback, puts the text into the HTML files and pushes the change here.
3. GitHub Pages republishes the site within a minute or two. Check it in the browser.

**What's happening here:** HTML is just text wrapped in labels called tags. `<p>` starts a paragraph and `</p>` ends it. `<h2>` is a section heading. The tags tell the browser (and screen readers) what each piece of text *is*; the CSS file decides how it *looks*. That separation is why you can rewrite every word without touching the design.

## Parked pages

Pages that aren't part of the first launch live in the `_parked/` folder: Stories, FAQ, Gift certificates, the four care sub-pages, the five guides and Resources, Terms and Accessibility. They keep their "Steve writes" boxes and nobody can reach them.

**What's happening here:** GitHub Pages skips any folder whose name starts with an underscore, so files in `_parked/` stay in the repository but are never published. To bring a page back, move it out of `_parked/` into the main folder and add it to the menu and footer.

## Things that repeat on every page

The header, phone line and footer are copied into every page. If you change the phone number, menu or footer, change it in every `.html` file. In VS Code: **Edit > Replace in Files** does all of them at once. (When the site moves to WordPress, these become one shared template.)

To find them: search for `604-935-6860`, `tel:+16049356860`, and `steve@steveandrews.media`.

## Before launch checklist

- [ ] Delete the draft banner (search `DRAFT banner` in each page) and the `/* 5. DRAFT-ONLY STYLES */` block at the end of `style.css` once no notes remain
- [ ] Replace every `copy-note` and `[placeholder]`
- [ ] Real photos in `images/`, with real `alt` text
- [ ] Connect the contact form (`contact.html`) to a form service: set `action="..."` and remove `data-draft="true"`
- [ ] Check captions on the Jancis Andrews film on YouTube, and add a transcript to the home page
- [ ] Add the domain to the `canonical` line in each page head
- [ ] Lawyer review of `privacy.html` (and `terms.html` before taking payment online)
- [ ] Remove the `<meta name="robots" content="noindex, nofollow">` line from every page (search `noindex`), so search engines can list the site
- [ ] Delete the "Before launch" note on `privacy.html` after the review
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
