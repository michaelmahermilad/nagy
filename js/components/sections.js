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
function card(title, body,lovey, i = 0) {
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
    <iframe height="578" width="100%" src="https://www.tiktok.com/player/v1/${lovey}?music_info=1&description=1&autoplay=1&muted=1&embed_from=embed_page" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" title="" allowfullscreen loading="lazy"></iframe>
    
    ` : ``}
    

 
    <video id="cardVideo" controls style="display:none">
      <source src="sample.mp4" type="video/mp4">
    </video>

  </div>

</div>

  
  
  
  
  
  
  `;
}
function grid(items) {
  return `<div class="cards">${items.map((item, i) => card(item[0], item[1], item[2],i)).join("")}</div>`;
}
export function renderSection(name, config, lang) {
  const c = config.content[lang];
  const t = ui[lang];
  let inner = "";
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
    inner = `<div class="section-heading"><span class="eyebrow">${t.testimonials}</span><h2 class="section-title">${esc(c.testimonialsTitle)}</h2></div>${grid(c.testimonials)}`;
  if (name === "contact")
    inner = `<div class="section-heading"><span class="eyebrow">${t.contact}</span><h2 class="section-title">${esc(c.contactTitle)}</h2><p class="muted">${esc(c.contact)}</p></div><form class="contact-form" id="contact-form"><label><span class="sr-only">${t.name}</span><input class="field" name="name" required maxlength="100" placeholder="${t.name}"></label><label><span class="sr-only">${t.email}</span><input class="field" name="email" type="email" required maxlength="160" placeholder="${t.email}"></label><label><span class="sr-only">${t.message}</span><textarea class="field" name="message" required maxlength="2000" rows="4" placeholder="${t.message}"></textarea></label><button class="button button-primary" type="submit">${t.send}</button><p class="muted">${t.formNote}</p><p class="notice" id="form-notice" role="status"></p></form>`;
  return `<section class="section" id="${name}"><div class="container">${inner}</div></section>`;
}


