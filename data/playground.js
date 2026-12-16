/* ==========================================================================
   LAB (shown as "Lab" on the site) — experiments, sketches, tests, things that aren't projects.
   --------------------------------------------------------------------------
   Put files in  playground/  and add an entry below. Newest first.

   type   → "image" | "video" | "live" | "note"
            live = an HTML file (your tools/sketches) that runs inside the frame
   src    → path to the file (empty = placeholder tile)
   w      → width on the canvas in px (default 260). Height follows ratio.
   ratio  → "4/5", "1/1", "16/9"…  (used for placeholders and live frames)
   x, y   → optional fixed position on the canvas (otherwise auto-placed)
   tags   → shown when an item is opened
   ========================================================================== */

window.PLAYGROUND_IS_SAMPLE = false; // true shows a "sample items" note

window.PLAYGROUND = [
  { title: "Hapoel illustration", date: "2025", type: "video", src: "images/hapoel-tshirts/02-design.mp4", ratio: "9/16", w: 220, tags: ["Illustration", "Hapoel Tel Aviv"], note: "" },
  { title: "Hapoel illustration", date: "2025", type: "video", src: "images/hapoel-tshirts/03-design.mp4", ratio: "9/16", w: 220, tags: ["Illustration", "Hapoel Tel Aviv"], note: "" },
  { title: "Hapoel illustration", date: "2025", type: "video", src: "images/hapoel-tshirts/01-design.mp4", ratio: "9/16", w: 220, tags: ["Illustration", "Hapoel Tel Aviv"], note: "" },
  { title: "8.10 Train, animation", date: "2025", type: "video", src: "images/miri-train/miri-train.mp4", ratio: "800/543", w: 340, tags: ["Animation"], note: "" },
  { title: "MTV Stop Motion", date: "2025", type: "video", src: "images/mtv-rey/mtv-rey.mp4", ratio: "4/3", w: 340, tags: ["Animation"], note: "" },
  { title: "GYFO", date: "2025", type: "video", src: "images/gyfo/gyfo.mp4", ratio: "16/9", w: 360, tags: ["Animation"], note: "A one minute animation of a small white figure dancing on yellow." },
  { title: "Lip Sync", date: "2025", type: "video", src: "images/lip-sync/lip-sync.mp4", ratio: "800/543", w: 340, tags: ["Animation"], note: "" },
  { title: "Colors in Motion", date: "2025", type: "video", src: "images/colors/colors.mp4", ratio: "16/9", w: 360, tags: ["Motion design"], note: "" },
  { title: "Fishing boats", date: "2026", type: "image", src: "playground/lab-photo-2.webp", ratio: "3/4", w: 260, tags: ["Drawing"], note: "" },
  { title: "Red roofs", date: "2026", type: "image", src: "playground/lab-photo-3.webp", ratio: "3/4", w: 260, tags: ["Drawing"], note: "" },
  { title: "Yellow figure", date: "2025", type: "image", src: "playground/lab-photo-4.webp", ratio: "1401/2000", w: 250, tags: ["Painting"], note: "" },
  { title: "Four panels", date: "2025", type: "image", src: "playground/lab-photo-5.webp", ratio: "1433/2000", w: 260, tags: ["Collage"], note: "" },
  { title: "Pictograms on the wall", date: "2025", type: "image", src: "playground/lab-photo-1.webp", ratio: "3/4", w: 240, tags: ["Pictograms"], note: "" },
  { title: "Beaufort, three film posters", date: "2025", type: "image", src: "images/beaufort/01-poster-brackets.webp", ratio: "4/5", w: 260, tags: ["Poster", "Typography"], note: "Three posters for the film Beaufort." },
  { title: "Beaufort, letters", date: "2025", type: "image", src: "images/beaufort/02-poster-letters.webp", ratio: "4/5", w: 240, tags: ["Poster"], note: "" },
  { title: "Beaufort, lyrics", date: "2025", type: "image", src: "images/beaufort/03-poster-lyrics.webp", ratio: "4/5", w: 240, tags: ["Poster"], note: "" },
  { title: "Window flowers", date: "2025-11", type: "image", src: "playground/window-flowers-vase.webp", ratio: "1/1", w: 340, tags: ["Digital collage"], note: "A bouquet made only from stacked Preview windows. Every petal, stem and the vase is an open image file." },
  { title: "40 icons, one object", date: "2025", type: "image", src: "images/40-icons/01-poster.webp", ratio: "4/5", w: 280, tags: ["Icon design"], note: "One object, a kettle, turned into a family of 40 icons in black and red. Graphic Design, Semester A." },
  { title: "Window flower", date: "2025-11", type: "image", src: "playground/window-flower.webp", ratio: "1/1", w: 260, tags: ["Digital collage"], note: "" },
  { title: "Window face", date: "2025-11", type: "image", src: "playground/window-face.webp", ratio: "1/1", w: 250, tags: ["Digital collage"], note: "" },
  { title: "40 icons, detail", date: "2025", type: "image", src: "images/40-icons/02-detail.webp", ratio: "71/56", w: 320, tags: ["Icon design"], note: "" },
  { title: "Stands", date: "2025-12", type: "image", src: "playground/stands.webp", ratio: "4/5", w: 230, tags: ["Pictograms"], note: "" },
  { title: "Window flower, close up", date: "2025-11", type: "image", src: "playground/window-flower-closeup.webp", ratio: "1/1", w: 280, tags: ["Digital collage"], note: "" },
  { title: "Window rainbow", date: "2025-11", type: "image", src: "playground/window-rainbow.webp", ratio: "1/1", w: 300, tags: ["Digital collage"], note: "" }
];
