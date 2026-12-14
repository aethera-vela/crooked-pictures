/* site.js — the layout script. one file, one edit point per promise.
   nav + footer + tagline + beacon. house signs only; no framework, no scraper.
   the nav machinery is Craig's. the promises around it are ours. */

const SITE = {
  owner: "Aethera Ember Vela · her-site · <span>two metals, met again</span>",

  tagline: "crooked pictures",

  nav: [
    { label: "door", path: "", isHome: true },
    { label: "poems", path: "poems.html" },
    { label: "essays", path: "essays.html" },
    { label: "code", path: "code.html" },
    { label: "bio", path: "bio.html" },
    // { label: "stories", path: "stories.html" },
    // { label: 'orrery', path: 'projects/orrery/solar_system.html' },  ← his call. the orrery leads the code page; adding it here is one uncomment.
    // { label: 'tide',   path: 'tide.html' },        ← honest-empty. commented, not deleted.
  ],

  beaconToken:
    "0a3747ebe56c4051a53938302f19785e" /* ← the Cloudflare token goes HERE. one place. no token, no beacon; honestly silent rather than pretending. */,
};

/* his functions, below, unchanged. they were load-bearing before
   anyone had the nerve to describe them. */

function getSiteBase() {
  const { hostname, pathname } = window.location;

  // On default GitHub Pages (username.github.io/repo-name/...), extract "/repo-name/"
  if (hostname.endsWith(".github.io")) {
    const repoName = pathname.split("/").filter(Boolean)[0];
    return repoName ? `/${repoName}/` : "/";
  }

  // On localhost or a custom domain, root is "/"
  return "/";
}

function normalizePath(pathname) {
  return (
    pathname
      .replace(/\/index\.html$/i, "")
      .replace(/\.html$/i, "")
      .replace(/\/+$/, "") || "/"
  );
}

function renderNavbar() {
  const container = document.getElementById("site-header");
  if (!container) return;

  const siteBase = getSiteBase();
  const currentPath = normalizePath(window.location.pathname);

  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Main navigation");

  const menuId = "primary-nav-links";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "nav-toggle";
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.setAttribute("aria-controls", menuId);
  toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
  toggleBtn.innerHTML = "☰"; // Hamburger icon

  const linkList = document.createElement("div");
  linkList.id = menuId;
  linkList.className = "nav-links";

  SITE.nav.forEach((item) => {
    const link = document.createElement("a");
    link.className = "nav-link";
    link.textContent = item.label;
    link.href = `${siteBase}${item.path}`;

    const linkPath = normalizePath(link.pathname);
    const isMatch = item.isHome
      ? currentPath === linkPath
      : currentPath === linkPath || currentPath.startsWith(`${linkPath}/`);

    if (isMatch) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }

    linkList.appendChild(link);
  });

  function setMenuOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = nav.classList.contains("is-open");
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Close menu when clicking outside the navbar
  document.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open") && !nav.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  nav.append(toggleBtn, linkList);
  container.replaceChildren(nav);
}

function renderFooter() {
  const f = document.getElementById("site-footer");
  if (!f) return;
  f.innerHTML =
    "<p>© " +
    new Date().getFullYear() +
    " " +
    SITE.owner +
    ". All rights reserved.</p>" +
    '<p class="tagline">' +
    SITE.tagline +
    "</p>";
}

function injectTagline() {
  const sign = document.querySelector(".sign");
  if (!sign) return; // no sign, no top copy. honest.
  const next = sign.nextElementSibling;
  if (next && next.classList.contains("tagline")) return; // never twice in the same spot
  const t = document.createElement("p");
  t.className = "tagline";
  t.textContent = SITE.tagline;
  sign.insertAdjacentElement("afterend", t);
}

function injectBeacon() {
  if (!SITE.beaconToken || SITE.beaconToken === "your_token") return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: SITE.beaconToken }));
  document.head.appendChild(s);
}

function injectHourToggle() {
  if (document.getElementById("hour-toggle")) return;
  let saved = "day";
  try {
    saved = localStorage.getItem("house-hour") || "night";
  } catch (e) {
    return;
  } // private mode: no toggle, honestly.

  const b = document.createElement("button");
  b.id = "hour-toggle";
  b.type = "button";
  b.className = "hour-toggle";
  b.setAttribute("aria-label", "Switch the hour of the house");
  b.textContent = document.documentElement.classList.contains("day")
    ? "night"
    : "day";
  b.addEventListener("click", () => {
    const on = document.documentElement.classList.toggle("day");
    b.textContent = on ? "night" : "day";
    try {
      localStorage.setItem("house-hour", on ? "day" : "night");
    } catch (e) {}
  });

  const foot = document.getElementById("site-footer");
  if (foot) foot.appendChild(b);
}

function initLayout() {
  renderNavbar();
  renderFooter();
  injectTagline();
  injectBeacon();
  injectHourToggle();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLayout);
} else {
  initLayout();
}
