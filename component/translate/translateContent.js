// Translates only the text of one ad or blog post, leaving the rest of the page
// alone. The site-wide switcher in the header uses the Google Translate widget,
// which can only translate a whole page into one language, so it cannot do this.
//
// This calls the free Google Translate endpoint that needs no API key. Google
// does not document or guarantee it: if it stops answering, readers see the
// original text and a notice, and the header switcher still works.
const ENDPOINT = "https://translate.googleapis.com/translate_a/single";

// Keeps one request comfortably small.
const MAX_CHUNK = 1500;

async function request(text, to) {
  const response = await fetch(
    `${ENDPOINT}?client=gtx&sl=auto&tl=${encodeURIComponent(to)}&dt=t`,
    { method: "POST", body: new URLSearchParams({ q: text }) },
  );
  if (!response.ok) throw new Error(`translate failed: ${response.status}`);
  const data = await response.json();
  return (data?.[0] || []).map((part) => part?.[0] || "").join("");
}

/** Splits one very long piece of text at spaces. */
function splitLong(text) {
  const parts = [];
  let rest = text;
  while (rest.length > MAX_CHUNK) {
    const space = rest.lastIndexOf(" ", MAX_CHUNK);
    const cut = space > 0 ? space : MAX_CHUNK;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut).trim();
  }
  parts.push(rest);
  return parts;
}

/**
 * Translates a list of single-line strings, several per request (one per line),
 * and returns them in the same order.
 */
async function translateLines(lines, to) {
  const out = [];
  let chunk = [];
  let size = 0;

  const flush = async () => {
    if (chunk.length === 0) return;
    const translated = (await request(chunk.join("\n"), to)).split("\n");
    if (translated.length === chunk.length) {
      out.push(...translated);
    } else {
      // Lines were merged or split: do this chunk one line at a time.
      for (const line of chunk) out.push(await request(line, to));
    }
    chunk = [];
    size = 0;
  };

  for (const line of lines) {
    if (line.length > MAX_CHUNK) {
      await flush();
      const pieces = [];
      for (const piece of splitLong(line)) pieces.push(await request(piece, to));
      out.push(pieces.join(" "));
      continue;
    }
    if (size + line.length + 1 > MAX_CHUNK) await flush();
    chunk.push(line);
    size += line.length + 1;
  }
  await flush();
  return out;
}

/**
 * Translates a plain-text title and an HTML body. Only text nodes are changed,
 * so the formatting, links and pictures in the body stay as they were.
 */
export async function translatePost({ title = "", html = "" }, to) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.trim()) nodes.push(walker.currentNode);
  }

  const oneLine = (value) => value.replace(/\s+/g, " ").trim();
  const lines = [oneLine(title), ...nodes.map((n) => oneLine(n.nodeValue))];
  const translated = await translateLines(
    lines.filter((line) => line),
    to,
  );

  let next = 0;
  const [newTitle, ...texts] = lines.map((line) =>
    line ? translated[next++] : "",
  );

  nodes.forEach((node, i) => {
    // Keep the spaces around the text, so words next to bold or links do not
    // run together.
    const before = node.nodeValue.match(/^\s*/)[0];
    const after = node.nodeValue.match(/\s*$/)[0];
    node.nodeValue = `${before}${texts[i].trim()}${after}`;
  });

  return { title: newTitle, html: doc.body.innerHTML };
}
