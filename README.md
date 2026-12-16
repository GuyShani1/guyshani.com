# Guy Shani — Portfolio

A static site, based on the structure of the Cargo template "Graphic G440".
No build step, no framework, no third-party requests.

## Easiest: the editor
Open `editor.html` in Chrome (double-click it in this folder), click **Open site folder…**,
choose this folder, and allow editing. Add/edit/reorder projects and Lab items, drop in
images or videos (they're resized and thumbnailed for you), tick **Title image** on any
image to put it inside the scrolling title, then **Save** and refresh `index.html`.

## Edit content
Everything lives in **`data/projects.js`**: your name, nav links, social links (footer), the
Information section (statement + columns, incl. Hobbies), the footer, and the list of projects.

## Add a project
1. Create `images/<slug>/` and put the images or videos in it (jpg, png, webp, gif, mp4).
2. Copy a project block in `data/projects.js` and fill it in:
   - `title`: the big marquee line. Use `<i>…</i>` for italics.
   - `speed`: marquee speed in px per second (negative = moves left).
   - `media`: e.g. `{ src: "images/paradigma/01.jpg", span: 2, caption: "Specimen" }`
     `span` is how many of the 4 grid columns it takes (1–4).
3. Order in the list = order on the homepage.

Images: export at about 2400px wide max and compress (squoosh.app) so the site stays fast.

### Images inside the titles + thumbnails
- Write `[img]` in a title to place the project's first image inside the text, `[img2]` for the second, etc.
- The homepage only ever loads small thumbnails. Create them with:
  `pip install pillow` then `python3 tools/make_thumbs.py`
  (writes `images/<project>/thumbs/<name>.webp`, 400px). Run it after adding images.
  If a thumb is missing, the full image is used instead.
- On hover, the project's images pop up over the text and follow the cursor. They don't download until someone hovers that row.

## Lab (experiments, not projects): a section on the homepage
(The data file is still called `data/playground.js`.)
Edit **`data/playground.js`**. Put files in `playground/` and add an entry:
`{ title, date, type: "image" | "video" | "live" | "note", src, w, ratio, tags, note }`
- `live` runs an HTML file (one of your tools or sketches) inside the frame.
- `w` is the width on the canvas; `x` and `y` pin a position (optional).
- Set `PLAYGROUND_IS_SAMPLE = false` once the items are yours.

## Featured (press, exhibitions, awards)
Edit `featured` in `data/projects.js`. `project: "<slug>"` also lists it on that project's page.
Set `featuredIsSample: false` once the entries are real.

## Preview locally
Open `index.html` in a browser, or run `npx serve .` in this folder.

## Files
- `index.html`: homepage (project index, Lab, Information)
- `project.html?p=<slug>`: project page
- `assets/css/style.css`: all styling (colors and sizes at the top)
- `assets/js/main.js`: rendering + marquee (no need to touch)
- `assets/fonts/`: Geist + Noto Sans Hebrew, self-hosted (SIL OFL)
- `netlify.toml`: deploy settings + security headers
- `robots.txt`: asks AI crawlers not to scrape the site

## Font
The template uses Diatype (Dinamo, commercial). Geist is a free stand-in.
To switch: license Diatype, add its woff2 to `assets/fonts/`, add an `@font-face`
in `style.css`, and change `--font`.
