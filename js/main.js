import { applyPreferences, savePreference } from "./core/preferences.js";
import { renderWebsite } from "./renderer.js";
import {
  initFacebookEmbed,
  initTikTokVideoLoaders,
  toggleDescription,
} from "./components/sections.js";
import { initAnimations } from "./animations.js";
const site = document.body.dataset.site;
const app = document.querySelector("#app");
const configLoaders = {
  portfolio: () => import("./config/portfolio.js"),
  speaker: () => import("./config/speaker.js"),
  landing: () => import("./config/landing.js"),
};
const loadConfig = configLoaders[site];
if (!loadConfig) {
  app.textContent = "Website configuration not found.";
  throw new Error(`Unknown website: ${site}`);
}
let config;
try {
  ({ default: config } = await loadConfig());
} catch (error) {
  app.textContent = "Website configuration could not be loaded.";
  throw error;
}
let prefs = applyPreferences(config);
let lang = prefs.language;
let theme = prefs.theme;
function render() {

      document.documentElement.dataset.theme = theme;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  renderWebsite(config, lang, theme);
  initTikTokVideoLoaders();
  initFacebookEmbed();
  initAnimations();
}
render();
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "toggle-description") {
    toggleDescription(button);
    return;
  }
  if (action === "language") {
    lang = lang === "en" ? "ar" : "en";
    savePreference("language", lang);
    render();
  }
  if (action === "theme") {
    theme = theme === "light" ? "dark" : "light";
    savePreference("theme", theme);
    render();
  }
  if (action === "menu") {
    const nav = document.querySelector("#site-nav");
    const open = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  }
});
document.addEventListener("click", (event) => {
  if (event.target.closest("#site-nav a"))
    document.querySelector("#site-nav")?.classList.remove("is-open");
});
document.addEventListener("submit", (event) => {
  if (event.target.id !== "contact-form") return;
  event.preventDefault();
  const data = new FormData(event.target);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const notice = document.querySelector("#form-notice");
  if (!name || !email || !message) {
    notice.textContent =
      lang === "ar" ? "يرجى ملء جميع الحقول." : "Please complete all fields.";
    return;
  }
  const whatsappMessage =
    lang === "ar"
      ? `مرحبًا،\n\nأتمنى أن تكونوا بخير. أود التواصل معكم بخصوص ما يلي:\n\n${message}\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\n\nشكرًا لكم على وقتكم واهتمامكم، وأتطلع إلى ردكم.\n\nمع خالص التقدير`
      : `Hello,\n\nI hope you are well. I am contacting you regarding the following:\n\n${message}\n\nName: ${name}\nEmail: ${email}\n\nThank you for your time and consideration. I look forward to your response.\n\nKind regards`;
  const whatsappUrl = `https://wa.me/201552825828?text=${encodeURIComponent(whatsappMessage)}`;
  window.location.assign(whatsappUrl);
});
