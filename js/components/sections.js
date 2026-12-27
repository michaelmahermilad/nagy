import { ui } from "../translations.js";
const esc = (s = "") =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );


export function toggleDescription(button) {
  const description = button
    .closest(".card-description")
    .querySelector(".description-text");
  description.classList.toggle("collapsed");
  button.textContent = description.classList.contains("collapsed")
    ? "..."
    : " Show less";
}

  // Choose media type
  function chooseMedia(type) {
    const image = document.getElementById("cardImage");
    const video = document.getElementById("cardVideo");

    image.style.display = type === "image" ? "block" : "none";
    video.style.display = type === "video" ? "block" : "none";
  }
function card(title, body, lovey, loadingLabel, i = 0) {
  return `
  
  
  
  
   
  
<div class="card reveal reveal-delay-${Math.min(i, 3)}">

  <!-- 1. Title -->
  <div class="card-title">
  ${esc(title)}
  </div>

  <!-- 2. Description -->
  <div class="card-description">
    <span class="description-text collapsed">
     ${esc(body)}
    </span>

    <button class="toggle-description" type="button" data-action="toggle-description">
      ...
    </button>
  </div>

  <!-- 3. Media -->
  <div class="card-media">

    <!-- Choose image or video -->

  ${lovey ? `
    <div class="video-loader" role="status">
      <span class="video-loader-spinner" aria-hidden="true"></span>
      <span class="sr-only">${esc(loadingLabel)}</span>
    </div>
    <iframe height="578" width="100%" src="https://www.tiktok.com/player/v1/${lovey}?music_info=1&description=1&autoplay=1&muted=1&embed_from=embed_page" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" title="${esc(title)}" allowfullscreen loading="lazy" data-video-embed></iframe>
    
    ` : ``}
    

 
    <video id="cardVideo" controls style="display:none">
      <source src="sample.mp4" type="video/mp4">
    </video>

  </div>

</div>

  
  
  
  
  
  
  `;
}
function grid(items, loadingLabel = ui.en.loadingVideo) {
  return `<div class="cards">${items.map((item, i) => card(item[0], item[1], item[2], loadingLabel, i)).join("")}</div>`;
}
export function initTikTokVideoLoaders() {
  document.querySelectorAll(".card-media iframe[data-video-embed]").forEach((frame) => {
    frame.addEventListener(
      "load",
      () => frame.closest(".card-media")?.classList.add("is-video-loaded"),
      { once: true },
    );
  });
}
let facebookResizeHandlerInstalled = false;
let facebookResizeTimer;
function fitFacebookEmbeds() {
  document.querySelectorAll(".facebook-embed iframe[data-facebook-page]").forEach((frame) => {
    const embed = frame.closest(".facebook-embed");
    const width = Math.max(180, Math.min(480, Math.floor(embed.clientWidth)));
    const pageUrl = new URL(frame.src);
    if (pageUrl.searchParams.get("width") === String(width)) return;
    pageUrl.searchParams.set("width", String(width));
    frame.width = String(width);
    frame.src = pageUrl.toString();
  });
}
export function initFacebookEmbed() {
  fitFacebookEmbeds();
  if (facebookResizeHandlerInstalled) return;
  window.addEventListener("resize", () => {
    window.clearTimeout(facebookResizeTimer);
    facebookResizeTimer = window.setTimeout(fitFacebookEmbeds, 150);
  });
  facebookResizeHandlerInstalled = true;
}
const specialtyIcons = {
  people: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20"/><path d="M16 5.5a3 3 0 0 1 0 5.8"/><path d="M17 15a5 5 0 0 1 3.5 4.8V20"/></svg>`,
  relationships: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 13 4-4"/><path d="M8 16H7a5 5 0 0 1 0-10h4"/><path d="M16 8h1a5 5 0 0 1 0 10h-4"/></svg>`,
  "self-awareness": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/><path d="M19 3v4"/><path d="M17 5h4"/></svg>`,
  communication: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8"/><path d="M8 12h5"/></svg>`,
  empowerment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16V4"/><path d="m5 9 6-5 4 3 4-4"/></svg>`,
};
export function renderSection(name, config, lang) {
  const c = config.content[lang];
  const t = ui[lang];
  let inner = "";
  if (name === "specialties") {
    const specialties = c.supportingSpecialties
      .map(
        ([icon, title, description], i) => `
          <article class="specialty-card reveal reveal-delay-${Math.min(i, 3)}">
            <span class="specialty-icon">${specialtyIcons[icon]}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(description)}</p>
          </article>`,
      )
      .join("");
    inner = `
      <div class="section-heading">
        <span class="eyebrow">${esc(c.specialtiesEyebrow)}</span>
        <h2 class="section-title">${esc(c.specialtiesTitle)}</h2>
        <p class="muted">${esc(c.specialtiesIntro)}</p>
      </div>
      <div class="faith-principle">
        <span class="faith-principle-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>
        </span>
        <div>
          <p class="faith-principle-label">${esc(c.faithPrincipleLabel)}</p>
          <p class="faith-principle-text">${esc(c.faithPrinciple)}</p>
        </div>
      </div>
      <div class="specialties-layout">
        <article class="specialty-feature reveal">
          <span class="specialty-icon">${specialtyIcons.people}</span>
          <p class="specialty-kicker">${esc(c.primarySpecialtyLabel)}</p>
          <h3>${esc(c.primarySpecialty)}</h3>
          <p>${esc(c.primarySpecialtyDescription)}</p>
        </article>
        <div class="specialty-support">
          <h3 class="specialty-support-title">${esc(c.supportingSpecialtiesLabel)}</h3>
          <div class="specialty-grid">${specialties}</div>
        </div>
      </div>`;
  }
  if (name === "about")
    inner = `<div class="section-heading"><span class="eyebrow">${t.about}</span><h2 class="section-title">${esc(c.aboutTitle)}</h2><p class="muted">${esc(c.about)}</p></div>`;
  if (["work", "talks", "benefits"].includes(name)) {
    const title = c[`${name}Title`];
    inner = `<div class="section-heading"><span class="eyebrow">${t[name] || name}</span><h2 class="section-title">${esc(title)}</h2></div>${grid(c[name] || [])}`;
  }
  if (name === "skills")
    inner = `<div class="section-heading"><span class="eyebrow">${t.skills}</span><h2 class="section-title">${esc(c.skillsTitle)}</h2></div><div class="tag-list">${c.skills.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>`;
  if (name === "process")
    inner = `<div class="section-heading"><span class="eyebrow">${t.process}</span><h2 class="section-title">${esc(c.processTitle)}</h2></div>${grid(c.process)}`;
  if (name === "testimonials")
    inner = `<div class="section-heading"><span class="eyebrow">${t.testimonials}</span><h2 class="section-title">${esc(c.testimonialsTitle)}</h2></div>${grid(c.testimonials, t.loadingVideo)}`;
  if (name === "facebook") {
    const pagePluginUrl = new URL("https://www.facebook.com/plugins/page.php");
    pagePluginUrl.searchParams.set("href", config.facebookUrl);
    pagePluginUrl.searchParams.set("tabs", "timeline");
    pagePluginUrl.searchParams.set("width", "480");
    pagePluginUrl.searchParams.set("height", "700");
    pagePluginUrl.searchParams.set("small_header", "false");
    pagePluginUrl.searchParams.set("adapt_container_width", "true");
    pagePluginUrl.searchParams.set("hide_cover", "false");
    pagePluginUrl.searchParams.set("show_facepile", "true");
    inner = `
      <div class="section-heading">
        <span class="eyebrow">${t.facebook}</span>
        <h2 class="section-title">${esc(c.facebookTitle)}</h2>
      </div>
      <div class="facebook-panel">
        <aside class="facebook-side-card">
          <span class="facebook-side-mark" aria-hidden="true">f</span>
          <p class="facebook-side-label">${t.facebook}</p>
          <h3>${esc(config.brand[lang])}</h3>
          <p class="facebook-side-description">${esc(c.facebookDescription)}</p>
          <p class="facebook-side-handle" dir="ltr">facebook.com/${esc(config.facebookHandle)}</p>
          <img
            class="facebook-side-portrait"
            src="${esc(config.hero[lang].visual)}"
            alt=""
            loading="lazy"
            decoding="async">
        </aside>
        <div class="facebook-embed">
          <iframe
            src="${esc(pagePluginUrl.toString())}"
            title="${esc(c.facebookFrameTitle)}"
            width="500"
            height="700"
            loading="lazy"
            data-facebook-page
            scrolling="no"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin">
          </iframe>
        </div>
      </div>`;
  }
  if (name === "contact")
    inner = `<div class="section-heading"><span class="eyebrow">${t.contact}</span><h2 class="section-title">${esc(c.contactTitle)}</h2><p class="muted">${esc(c.contact)}</p></div><form class="contact-form" id="contact-form"><label><span class="sr-only">${t.name}</span><input class="field" name="name" required maxlength="100" placeholder="${t.name}"></label><label><span class="sr-only">${t.email}</span><input class="field" name="email" type="email" required maxlength="160" placeholder="${t.email}"></label><label><span class="sr-only">${t.message}</span><textarea class="field" name="message" required maxlength="2000" rows="4" placeholder="${t.message}"></textarea></label><button class="button button-primary" type="submit">${t.send}</button><p class="muted">${t.formNote}</p><p class="notice" id="form-notice" role="status"></p></form>`;
  return `<section class="section" id="${name}"><div class="container">${inner}</div></section>`;
}


