const SITE_OWNER = 'Aethera Ember Vela · her-site · two metals, met again';

const NAV_ITEMS = [
  { label: 'door', path: '', isHome: true },
  { label: 'poems', path: 'poems.html' },
  { label: 'essays', path: 'essays.html' },
  // { label: 'tide', path: 'tide.html' },
  { label: 'code', path: 'code.html' },
  { label: 'bio', path: 'bio.html' },
];

function getSiteBase() {
  const { hostname, pathname } = window.location;

  // On default GitHub Pages (username.github.io/repo-name/...), extract "/repo-name/"
  if (hostname.endsWith('.github.io')) {
    const repoName = pathname.split('/').filter(Boolean)[0];
    return repoName ? `/${repoName}/` : '/';
  }

  // On localhost or a custom domain, root is "/"
  return '/';
}

function normalizePath(pathname) {
  return pathname
    .replace(/\/index\.html$/i, '')
    .replace(/\.html$/i, '')
    .replace(/\/+$/, '') || '/';
}

function renderNavbar() {
  const container = document.getElementById('site-header');
  if (!container) return;

  const siteBase = getSiteBase();
  const currentPath = normalizePath(window.location.pathname);

  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Main navigation');

  const menuId = 'primary-nav-links';

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'nav-toggle';
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-controls', menuId);
  toggleBtn.setAttribute('aria-label', 'Toggle navigation menu');
  toggleBtn.innerHTML = '&#9776;'; // Hamburger icon

  const linkList = document.createElement('div');
  linkList.id = menuId;
  linkList.className = 'nav-links';

  NAV_ITEMS.forEach((item) => {
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.textContent = item.label;
    link.href = `${siteBase}${item.path}`;

    const linkPath = normalizePath(link.pathname);
    const isMatch = item.isHome
      ? currentPath === linkPath
      : currentPath === linkPath || currentPath.startsWith(`${linkPath}/`);

    if (isMatch) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }

    linkList.appendChild(link);
  });

  function setMenuOpen(isOpen) {
    nav.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = nav.classList.contains('is-open');
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu when pressing Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Close menu when clicking outside the navbar
  document.addEventListener('click', (event) => {
    if (nav.classList.contains('is-open') && !nav.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  nav.append(toggleBtn, linkList);
  container.replaceChildren(nav);
}

function renderFooter() {
  const container = document.getElementById('site-footer');
  if (!container) return;

  const year = new Date().getFullYear();

  const p = document.createElement('p');
  p.textContent = `© ${year} ${SITE_OWNER}. All rights reserved.`;

  container.replaceChildren(p);
}

function initLayout() {
  renderNavbar();
  renderFooter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLayout);
} else {
  initLayout();
}
