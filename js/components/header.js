import { ui } from '../translations.js';
export function Header(config, lang, theme) {
  const t = ui[lang];
  const links = config.sections
    .map((key) => `<a href="#${key}">${t[key] || key}</a>`)
    .join("");
  const facebookLink = config.facebookUrl
    ? `<a class="facebook-header-link" href="${config.facebookUrl}" target="_blank" rel="noopener noreferrer" aria-label="${t.facebookLinkLabel}" title="${t.facebookLinkLabel}"><span aria-hidden="true">f</span></a>`
    : "";

  return `<header class="site-header"><div class="container nav"><a class="brand" href="#top">${config.brand[lang]}</a><nav class="nav-links" id="site-nav" aria-label="Main navigation">${links}</nav><div class="nav-actions">${facebookLink}<button class="icon-button menu-toggle" type="button" data-action="menu" aria-label="${t.menu}" aria-expanded="false">☰</button><button class="select-button" type="button" data-action="language" aria-label="${t.language}">${t.language}</button><button class="icon-button" type="button" data-action="theme" aria-label="${t.theme}">${theme === 'dark' ? '☀' : '☾'}</button></div></div></header>`;
}
