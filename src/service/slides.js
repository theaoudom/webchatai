// Render a structured slide deck (from generateSlideDeck) into a .pptx file.
// Uses pptxgenjs in pure-JS mode (no headless browser), so it runs fine on the
// Node serverless runtime that backs the Telegram webhook route and /api/slides.

import PptxGenJS from "pptxgenjs";

// Deck styles. The /slides page offers all three; Telegram uses violet.
// Colours match the slide previews on the web page (components/slides).
export const DECK_STYLES = {
  violet: { coverBg: "5B3DF5", coverText: "FFFFFF", bg: "FFFFFF", title: "17123A", text: "3A345E", line: "5B3DF5", dot: "C6F432" },
  light: { coverBg: "FBFAFF", coverText: "17123A", bg: "FFFFFF", title: "17123A", text: "3A345E", line: "17123A", dot: "C6F432" },
  dark: { coverBg: "0F0C1F", coverText: "F3F1FF", bg: "17123A", title: "F3F1FF", text: "ADA7D1", line: "C6F432", dot: "C6F432" },
};

/**
 * Build a PowerPoint file from a deck object.
 * @param {{title:string, subtitle?:string, slides:{title:string,bullets:string[]}[]}} deck
 * @param {{style?: "violet"|"light"|"dark"}} [options]
 * @returns {Promise<{buffer:Buffer, filename:string}>}
 */
export async function buildPptx(deck, options = {}) {
  const C = DECK_STYLES[options.style] || DECK_STYLES.violet;
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE"; // 13.3 x 7.5 in (16:9)
  pptx.author = "Dom-AI";
  pptx.title = deck.title;

  // --- Title slide ---
  const cover = pptx.addSlide();
  cover.background = { color: C.coverBg };
  cover.addText(deck.title, {
    x: 0.7,
    y: 2.4,
    w: 11.9,
    h: 1.8,
    fontSize: 40,
    bold: true,
    color: C.coverText,
    align: "left",
  });
  if (deck.subtitle) {
    cover.addText(deck.subtitle, {
      x: 0.7,
      y: 4.2,
      w: 11.9,
      h: 1,
      fontSize: 20,
      color: C.coverText,
      align: "left",
    });
  }
  cover.addText("Made with Dom-AI", {
    x: 0.7,
    y: 6.7,
    w: 6,
    h: 0.4,
    fontSize: 12,
    color: C.coverText,
    align: "left",
  });
  // Lime dot, bottom-right (the dot of the DomAI mark).
  cover.addShape(pptx.ShapeType.ellipse, {
    x: 12.2,
    y: 6.6,
    w: 0.45,
    h: 0.45,
    fill: { color: C.dot },
    line: { color: C.dot },
  });

  // --- Content slides ---
  for (const slide of deck.slides) {
    const s = pptx.addSlide();
    s.background = { color: C.bg };

    s.addText(String(slide.title || "").trim() || " ", {
      x: 0.7,
      y: 0.5,
      w: 11.9,
      h: 1,
      fontSize: 28,
      bold: true,
      color: C.title,
      align: "left",
    });
    // Accent underline beneath the title.
    s.addShape(pptx.ShapeType.line, {
      x: 0.7,
      y: 1.5,
      w: 11.9,
      h: 0,
      line: { color: C.line, width: 3 },
    });

    const bullets = Array.isArray(slide.bullets) ? slide.bullets : [];
    const textObjs = bullets
      .map((b) => String(b || "").trim())
      .filter(Boolean)
      .map((b) => ({ text: b, options: { bullet: { indent: 20 }, paraSpaceAfter: 10 } }));

    if (textObjs.length) {
      s.addText(textObjs, {
        x: 0.9,
        y: 1.9,
        w: 11.5,
        h: 5,
        fontSize: 18,
        color: C.text,
        align: "left",
        valign: "top",
      });
    }
  }

  // pptxgenjs writes a Node Buffer with outputType "nodebuffer".
  const buffer = await pptx.write({ outputType: "nodebuffer" });
  return { buffer, filename: makeFilename(deck.title) };
}

// Turn a deck title into a safe .pptx filename. Keeps letters of any script
// (Khmer, Korean...) so non-English decks don't all become "presentation".
function makeFilename(title) {
  const base = String(title || "presentation")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "presentation"}.pptx`;
}
