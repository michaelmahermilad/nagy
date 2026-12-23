import { Header } from "./components/header.js";
import { Hero } from "./components/hero.js";
import { renderSection } from "./components/sections.js";
import { Footer } from "./components/footer.js";
export function renderWebsite(config, lang, theme) {
  const app = document.querySelector("#app");
  app.innerHTML =
    Header(config, lang, theme) +
    Hero(config, lang) +

    `

   `+
    config.sections.map((s) => renderSection(s, config, lang)).join("") +
    Footer(config, lang);
  document.title = `${config.brand[lang]} | ${config.type === "speaker" ? "Speaker" : config.type === "landing" ? "Welcome" : "Portfolio"}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta)
    meta.content = config.content[lang].about || config.hero[lang].description;
}
