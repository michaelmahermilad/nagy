import { ui } from "../translations.js";
export function Footer(config, lang) {
  return `
  
  
  
  
  <footer class="site-footer"><div class="container footer-inner"><span>© ${new Date().getFullYear()} ${config.brand[lang]}</span><span>${ui[lang].footer}</span></div></footer>`;
}
