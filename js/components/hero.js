export function Hero(config, lang) {
  const h = config.hero[lang];
  const tiktokHandle = config.tiktokHandle || "thegodwhosaves";
  const media =
    config.type === "speaker"
      ? `<div class="hero-media hero-media--portrait reveal reveal-delay-2">
          <div class="hero-portrait-frame">
            <img class="hero-portrait" src="${h.visual}" alt="${config.brand[lang]}" fetchpriority="high">
          </div>
          <span class="portrait-accent portrait-accent--one"></span>
          <span class="portrait-accent portrait-accent--two"></span>
        </div>`
      : `<div class="hero-media reveal reveal-delay-2" aria-hidden="true">
          <div class="tiktok-wrapper">
            <blockquote
              class="tiktok-embed"
              cite="https://www.tiktok.com/@${tiktokHandle}"
              data-unique-id="${tiktokHandle}"
              data-embed-from="embed_page"
              data-embed-type="creator">
              <section>
                <a target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@${tiktokHandle}">@${tiktokHandle}</a>
              </section>
            </blockquote>
          </div>
        </div>`;

  return `<main id="main-content">
    <section class="hero" id="top">
      <div class="container hero-grid">
        <div class="hero-copy reveal">
          <span class="eyebrow">${h.eyebrow}</span>
          <h1>${h.title}</h1>
          <p>${h.description}</p>
          <div class="actions">
            <a class="button button-primary" href="#${config.type === "portfolio" ? "work" : "contact"}">${h.primary}</a>
            <a class="button button-secondary" href="#${config.type === "portfolio" ? "contact" : "about"}">${h.secondary}</a>
          </div>
        </div>
        ${media}
      </div>
    </section>
  </main>`;
}
