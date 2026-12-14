// md.js — fetches md files and renders them onto a page.
// third edition: manifest param, essay flag, soft-wrap collapse.
// overwrite everything in the file. CRLF-safe.

async function renderPieces(conn, manifest, isEssay) {
  // resolve whatever we were handed against THIS page's directory.
  // works on localhost, on /repo-name/, on a custom domain, and shrugs
  // whether the caller wrote 'poems/' or '/poems/'.
  const dir = new URL("./", location.href).pathname;
  conn = dir + String(conn || "").replace(/^\//, "");

  const names = await (await fetch(conn + (manifest || "poems.json"))).json();

  const mount = document.getElementById("pieces");

  // added reverse() so that the newest pieces appear at the top of the page. if you want them in chronological order, remove reverse().
  // mutation okay, not used elsewhere
  for (const f of names.reverse()) {
    const md = (await (await fetch(conn + f)).text()).replace(/\r/g, "");
    const m = md.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    let meta = {},
      body = md;
    if (m) {
      m[1].split("\n").forEach((l) => {
        const i = l.indexOf(":");
        if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim();
      });
      body = m[2];
    }

    // prose collapses editor soft-wraps. verse keeps every line it was given.
    if (isEssay) {
      body = body
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
        .join("\n\n");
    }

    const el = document.createElement("div");
    el.className = "piece";
    el.id = f.replace(/\.md$/, "");
    const note = [meta.when, meta.say].filter(Boolean).join(" · ");
    el.innerHTML =
      "<h2>" +
      fmt(meta.title || "") +
      "</h2>" +
      '<div class="poem">' +
      fmt(body) +
      "</div>" +
      (note ? '<p class="note">' + fmt(note) + "</p>" : "");
    mount.appendChild(el);
  }

  // the anchor arrived before the content did. now it can land.
  if (location.hash){
    const t = document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  }

}

function fmt(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}
function esc(s) {
  return String(s).replace(/&/g, "&").replace(/</g, "<");
}
