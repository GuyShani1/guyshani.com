/* ==========================================================================
   SITE CONTENT — edit this file to change everything on the site.
   --------------------------------------------------------------------------
   To add a project:
     1. Make a folder:  images/<slug>/
     2. Drop your images in it (jpg / png / webp / gif / mp4).
     3. Copy one project block below and fill it in.
   Order in this list = order on the homepage.

   title   → the big marquee line. Wrap words in <i>…</i> for italics.
   speed   → marquee speed for that row (pixels per second). Negative = moves left.
   media   → images/videos, shown in a 4-column grid on the project page.
             Just add  { src: "images/<project>/file.webp", caption: "" }  — each frame
             takes the image's own shape; wide images get a full row, others half.
             Optional  span: 1–4  to force a width (columns out of 4).
             ratio: only used for placeholders (when src is empty).
   ========================================================================== */

window.SITE = {
  name: "Guy Shani",
  // The line at the bottom of the first screen on the homepage
  intro: "I design stuff. Typefaces, motion, interfaces and the tools that make them. Third year Visual Communication at Shenkar, Tel Aviv.",
  year: "2026",
  tagline: "Visual Communication, Shenkar",
  nav: [
    { label: "Information", href: "index.html#information" },
    { label: "Lab", href: "index.html#lab" }
  ],

  // Shown in the footer. Remove any you don't use; order = order on the page.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/guysha___/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/guy-shani-2b7bba218/" }
  ],

  information: {
    portrait: "images/about/guy.webp", // your photo beside the statement (remove the line to hide it)
    // The big line at the top of the Information section. <span class="muted">…</span> = grey text.
    statement: 'Hey, I’m Guy Shani, and I design stuff. <i>Products, branding, motion, and digital experiences.</i> I like exploring where design and technology meet, and when the right tool doesn’t exist, I build it myself. <i>Making fun stuff, seriously.</i>',
    // Four small columns underneath. Each has a label and either a list (items) or text (html).
    // Columns under the statement, in this order (3 per row).
    blocks: [
      { label: "Contact", items: [
        '<a href="mailto:guyshanidesigns@gmail.com">guyshanidesigns@gmail.com</a>',
        '<a href="https://www.instagram.com/guysha___/" target="_blank" rel="noopener">Instagram</a>',
        '<a href="cv.pdf" target="_blank">Curriculum Vitae</a>',
        "Tel Aviv, Israel"
      ] },
      { label: "Education", html: "<p>B.Des Visual Communication<br>Shenkar College, 3rd year</p>" },
      { label: "Disciplines", items: ["Branding", "Motion Design", "Creative Coding", "Generative Systems", "Product Design"] },
      { label: "Hobbies", items: [
        '<span class="hapoel">Hapoel Tel Aviv</span>',
        "Coffee",
        "Cinema",
        "Travel",
        "Art",
        "Fashion"
      ] },
      { socials: true },   // ← the social links (edit them in socials: above)
      { featured: true }   // ← where the Featured list sits (last)
    ]
  },

  // Where the work was featured — press, exhibitions, awards, talks.
  // project: optional slug → the entry links to that project and also shows on its page.
  // url: optional external link (article, exhibition page).
  featured: [
    { year: "2026", where: "Beit Ariela Design Library", type: "Collection", project: "", url: "https://ariela.today/departments/visual" },
    { year: "2026", where: "Tel Aviv Yafo City Museum Archive", type: "Collection", project: "", url: "" }
  ],
  // Set to true once the list above is real; while false a "sample entries" note shows.
  featuredIsSample: false,

  footer: {
    left: "Guy Shani, Portfolio 2026"
  }
};

window.PROJECTS = [
  {
    slug: "methodology",
    coverVideo: "images/methodology/01-cover-loop.mp4",   // phone card: the three floor posters, 3 s each
    preview: ["images/methodology/10-print-1.mp4", "images/methodology/11-print-2.mp4", "images/methodology/12-print-3.mp4"],
    title: "<i>Methodology</i> / In Between",
    speed: -50,
    year: "2026",
    category: ["Graphic Design", "Creative Coding", "Typography"],
    tools: "Custom drawing tool",
    description: "<p>Made in the Methodology: Design Language course. I built a tool for drawing with type on a trackpad, so every image is made of thousands of repeated words. Up close it’s all text. From far away it turns into a sun, a flower, a bike.</p><p>With it I made “In Between” (בין לבין), a poster series for a made up music festival that happens in the spaces between buildings.</p>",
    media: [
      { src: "images/methodology/02-sun-post.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/methodology/03-flower.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/methodology/04-bikes.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/methodology/01-system.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/methodology/09-process.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/methodology/20-photo-1.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/methodology/10-print-1.mp4", w: 1080, h: 1920, row: true, caption: "" },
      { src: "images/methodology/11-print-2.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/methodology/12-print-3.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/methodology/13-print-4.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/methodology/14-print-5.mp4", w: 1080, h: 1920, row: true, caption: "" },
      { src: "images/methodology/15-print-6.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/methodology/21-photo-2.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/methodology/22-photo-3.webp", w: 1275, h: 2000, caption: "" }
    ]
  },
  {
    slug: "between-homelands",
    title: "Between Two <i>Homelands</i>",
    speed: -45,
    year: "2026",
    category: ["Editorial", "Typography"],
    tools: "",
    description: "<p>An editorial booklet about exile, coming back and identity. It follows people moving between continents and inside themselves. Big Hebrew and English type is broken into black and white shapes, so the page itself feels caught between two places.</p>",
    media: [
      { src: "images/between-gallon/00-cover.webp", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/between-gallon/01-all-together.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/between-gallon/10-photo-1.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/between-gallon/02-video-1.mp4", w: 1080, h: 1920, row: true, caption: "" },
      { src: "images/between-gallon/03-video-2.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/between-gallon/04-video-3.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/between-gallon/05-video-4.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/between-gallon/06-video-5.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/between-gallon/11-photo-2.webp", w: 1500, h: 2000, row: true, caption: "" },
      { src: "images/between-gallon/12-photo-3.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/between-gallon/13-photo-4.webp", w: 1500, h: 2000, caption: "" }
    ]
  },
  {
    slug: "moss",
    page: "moss/index.html?embed",   // this project shows its own page (white, scrolling) in place of the image strip
    coverVideo: "moss/v/g3.mp4",   // the spinning silicone monstera, on white
    cover: "moss/p/g3.jpg",
    coverFit: "contain",
    preview: ["moss/p/g3.jpg", "moss/p/session.jpg", "moss/p/work.jpg"],
    title: "<i>Moss</i> Plant App",
    speed: -48,
    year: "2026",
    category: ["UI / UX", "3D", "Motion Design"],
    tools: "",
    description: "<p>Moss helps you scan, identify, and care for your plants, from watering guidance to problem diagnosis and treatment. It also turns your plants into a personal collection you can customize and share.</p><p>Every plant is a soft silicone 3D object, generated as a still and then animated.</p>",
    media: [
      { src: "moss/p/session.jpg", caption: "" },
      { src: "moss/p/g1.jpg", caption: "" },
      { src: "moss/p/work.jpg", caption: "" }
    ]
  },
  {
    slug: "garden-tools",
    title: "Brutalism [img] × Garden <i>Tools</i> [img2]",
    speed: -55,
    year: "2025",
    category: ["Graphic Design", "Illustration"],
    tools: "",
    description: "<p>Nine garden tools redrawn as heavy isometric pictograms in the language of brutalist architecture: a shovel, rake, watering can, lawn mower, shears, wheelbarrow, hose, chainsaw and more. One green, solid masses, thin white edges.</p><p>There’s one poster with the whole set and a series with one tool each, labelled in a pixel Hebrew font.</p>",
    media: [
      { src: "images/garden-tools/01-all-tools.webp", w: 1600, h: 2000, row: true, caption: "The full set" },
      { src: "images/garden-tools/03-lawn-mower.webp", w: 1600, h: 2000, caption: "Lawn mower", inline: "images/garden-tools/inline-lawn-mower.webp" },
      { src: "images/garden-tools/02-watering-can.webp", w: 1600, h: 2000, caption: "Watering can", inline: "images/garden-tools/inline-watering-can.webp" },
      { src: "images/garden-tools/04-chainsaw.webp", w: 1600, h: 2000, row: true, caption: "Chainsaw" },
      { src: "images/garden-tools/05-shears-wheelbarrow-hose.webp", w: 1600, h: 2000, caption: "Shears, wheelbarrow, hose" },
      { src: "images/garden-tools/06-chainsaw-detail.webp", w: 1600, h: 2000, caption: "Chainsaw, detail" }
    ]
  },
  {
    slug: "hapoel-album",
    coverVideo: "images/hapoel-album/10-stadium-film.mp4",
    preview: ["images/hapoel-album/10-stadium-film.mp4", "images/hapoel-album/01-stand-on-pitch.webp", "images/hapoel-album/22-stadium-3.webp"],
    title: "See You in the Great <i>Stand</i> [img]",
    speed: -45,
    year: "2025",
    category: ["Graphic Design", "Photography", "Model Making"],
    tools: "",
    description: "<p>A vinyl cover in memory of the members of the Hapoel Tel Aviv community who fell. A tiny stand of red and white seats, covered in little fan scarves, sits on the touchline of a real pitch.</p><p>The back cover lists their names and ends with “See you in the great stand in the sky.”</p>",
    media: [
      { src: "images/hapoel-album/02-front.webp", w: 2000, h: 1381, row: true, caption: "Front" },
      { src: "images/hapoel-album/03-back.webp", w: 2000, h: 1050, caption: "Back" },
      { src: "images/hapoel-album/10-stadium-film.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/hapoel-album/01-stand-on-pitch.webp", w: 1873, h: 2000, caption: "", inline: "images/hapoel-album/inline-stand.webp" },
      { src: "images/hapoel-album/11-stadium-video.mp4", w: 1080, h: 1920, caption: "" },
      { src: "images/hapoel-album/20-stadium-1.webp", w: 1333, h: 2000, row: true, caption: "" },
      { src: "images/hapoel-album/21-stadium-2.webp", w: 1333, h: 2000, caption: "" },
      { src: "images/hapoel-album/22-stadium-3.webp", w: 1333, h: 2000, caption: "" },
      { src: "images/hapoel-album/23-stadium-4.webp", w: 1333, h: 2000, row: true, caption: "" },
      { src: "images/hapoel-album/24-stadium-5.webp", w: 1333, h: 2000, caption: "" },
      { src: "images/hapoel-album/12-stadium-reel.mp4", w: 720, h: 1280, caption: "" }
    ]
  },
  {
    slug: "dandy-poster",
    cover: "images/dandy-poster/03-poster-photo.webp",   // thumbnail only (not on the page)
    still: true,   // card shows the cover as a still picture, no motion
    preview: ["images/dandy-poster/03-poster-photo.webp"],
    title: "Dandy & <i>Friends</i>",
    speed: -50,
    year: "2026",
    category: ["Graphic Design", "Motion Design"],
    tools: "",
    description: "<p>A poster for a Dandy &amp; Friends night on 22.12 at HIVE. Red and green, with pixel flowers growing around the frame, plus a looping riso style animation of the flower.</p>",
    media: [
      { src: "images/dandy-poster/01-poster.webp", w: 1428, h: 2000, caption: "" },
      { src: "images/dandy-poster/02-riso-loop.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/dandy-poster/04-post-info.webp", w: 1080, h: 1350, caption: "" }
    ]
  },
  {
    slug: "hapoel-tshirts",
    title: "Hapoel Tel Aviv <i>T-Shirts</i>",
    speed: -50,
    year: "2026",
    category: ["Illustration", "Graphic Design"],
    tools: "",
    description: "<p>Embroidered shirts for Hapoel Tel Aviv fans. Just the letters ה.ת.א, small, in red on white and black on sand.</p>",
    media: [
      { src: "images/hapoel-tshirts/16-street.webp", w: 1339, h: 2000, row: true, caption: "" },
      { src: "images/hapoel-tshirts/12-laughing.webp", w: 1339, h: 2000, caption: "" },
      { src: "images/hapoel-tshirts/11-seated.webp", w: 2000, h: 1844, caption: "" },
      { src: "images/hapoel-tshirts/10-scooter.webp", w: 1339, h: 2000, row: true, caption: "" },
      { src: "images/hapoel-tshirts/15-close.webp", w: 1339, h: 2000, caption: "" },
      { src: "images/hapoel-tshirts/13-arm.webp", w: 1339, h: 2000, caption: "" },
      { src: "images/hapoel-tshirts/14-bag.webp", w: 1339, h: 2000, caption: "" }
    ]
  },
  {
    slug: "hapoel-game-app",
    coverVideo: "images/hapoel-vs-beitar/15-table.mp4",   // phone card plays the live league table
    preview: ["images/hapoel-vs-beitar/15-table.poster.webp"],
    title: "Hapoel Game <i>App</i>",
    speed: -48,
    year: "2025",
    category: ["UI / UX"],
    tools: "",
    description: "<p>A matchday app for Hapoel Tel Aviv vs. Beitar Jerusalem. It has a landing page, a live timeline, VAR moments, the table, a graffiti wall and widgets.</p>",
    media: [
      { src: "images/hapoel-vs-beitar/10-landing.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/hapoel-vs-beitar/11-homepage.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/hapoel-vs-beitar/12-timeline.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/hapoel-vs-beitar/13-timeline-2.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/hapoel-vs-beitar/14-var.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/hapoel-vs-beitar/15-table.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/hapoel-vs-beitar/16-graffiti.mp4", w: 1080, h: 1350, caption: "" },
      { src: "images/hapoel-vs-beitar/17-widgets.mp4", w: 1080, h: 1350, row: true, caption: "" },
      { src: "images/hapoel-vs-beitar/18-process.mp4", w: 1080, h: 1350, caption: "" }
    ]
  },
  {
    slug: "from-the-day-i-was-born",
    controls: true,   // films: show play / sound / fullscreen
    coverVideo: "images/from-the-day-i-was-born/01-card-loop.mp4",   // 4 s from the middle of the film
    cover: "images/from-the-day-i-was-born/00-card-3.webp",   // a frame from the middle of the film, shown whole on white
    coverFit: "contain",
    preview: ["images/from-the-day-i-was-born/00-cover.webp"],
    title: "From the Day I Was <i>Born</i>",
    speed: -45,
    year: "2026",
    category: ["Animation", "Motion Design"],
    tools: "",
    description: "<p>Hapoel Generations. A short animated film about loving Hapoel Tel Aviv and passing it down, father to son, from the day you’re born.</p>",
    media: [
      { src: "images/from-the-day-i-was-born/01-hapoel-generations.mp4", w: 1592, h: 1080, caption: "" }
    ]
  },
  {
    slug: "miri-train",
    title: "8.10 <i>Train</i>",
    speed: -45,
    year: "2025",
    category: ["Animation", "Illustration"],
    tools: "",
    description: "<p>A small model of a train carriage, made by hand. The speckled blue seats and floor, the window, the little signs and the LED display that says WC 8.10.</p>",
    media: [
      { src: "images/miri-train/01-model.webp", w: 1500, h: 2000, row: true, caption: "" },
      { src: "images/miri-train/02-detail.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/miri-train/03-display.webp", w: 1500, h: 2000, caption: "" },
      { src: "images/miri-train/04-in-hand.webp", w: 1500, h: 2000, caption: "" }
    ]
  }
];
