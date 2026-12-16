/* ==========================================================
   Shared parts of the site: menu bar, contact footer, clock,
   mobile menu and work filters.

   ✏️  EDIT YOUR DETAILS HERE — every page reads from SITE.
   Anything still marked "[Placeholder: …]" shows on the site
   as a placeholder until you replace it.
   ========================================================== */

const SITE = {
  name: "Tint Zaw Htun",
  city: "Bangkok",
  timeZone: "Asia/Bangkok",
  gmtLabel: "GMT+7",
  year: 2026,

  // Contact links. Put a real address/URL in `href` and a label in `text`.
  // Leave href as "" to keep it as a placeholder (not clickable).
  email:    { text: "[Placeholder: email]", href: "" },              // e.g. "mailto:you@example.com"
  linkedin: { text: "[Placeholder: LinkedIn]", href: "" },           // e.g. "https://www.linkedin.com/in/…"
  social:   { text: "[Placeholder: Behance or Dribbble]", href: "" },
  cv:       { text: "Download CV ↓ [Placeholder: CV file]", href: "" } // e.g. "/assets/cv/tint-cv.pdf"
};

(function () {
  const root = "/";
  const page = document.body.dataset.page || "";

  const link = (item, cls) => {
    const isPh = !item.href;
    const label = item.text.replace(/↓|↗/g, m => `<span class="arrow">${m}</span>`);
    return isPh
      ? `<span class="${cls}" title="Placeholder: add it in assets/js/site.js">${label}</span>`
      : `<a class="${cls}" href="${item.href}"${item.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
  };

  /* ---- Menu bar ---- */
  const nav = document.querySelector("[data-site-nav]");
  if (nav) {
    const items = [
      ["work", "Work", root + "work/"],
      ["about", "About", root + "about.html"],
      ["playground", "Playground", root + "playground.html"],
      ["contact", "Contact", root + "about.html#contact"]
    ];
    nav.classList.add("site-nav");
    nav.innerHTML = `
      <div class="wrap">
        <a class="logo" href="${root}" aria-label="${SITE.name}, home">tint<span>.</span></a>
        <nav class="nav-links" id="nav-links" aria-label="Main">
          ${items.map(([key, label, href]) =>
            `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>[ ${label} ]</a>`).join("")}
        </nav>
        <div class="nav-right">
          <span class="local-time" data-clock>${SITE.city} --:-- ${SITE.gmtLabel}</span>
          <a class="btn btn-light" href="#contact">Let's talk <span class="arrow">↗</span></a>
          <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
        </div>
      </div>`;
    const btn = nav.querySelector(".menu-btn");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Close" : "Menu";
    });
    nav.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menu";
    }));
  }

  /* ---- Contact footer ---- */
  const foot = document.querySelector("[data-site-footer]");
  if (foot) {
    foot.id = "contact";
    foot.classList.add("contact", "on-ink");
    foot.innerHTML = `
      <div class="wrap">
        <p class="label muted">Got a project or a role?</p>
        ${SITE.email.href
          ? `<a class="lets-talk" href="${SITE.email.href}">`
          : `<div class="lets-talk">`}
          <span class="display-xl">Let's talk</span>
          <span class="round-arrow" aria-hidden="true">↗</span>
        ${SITE.email.href ? `</a>` : `</div>`}
        <div class="contact-chips">
          ${link(SITE.email, "chip")}
          ${link(SITE.linkedin, "chip")}
          ${link(SITE.social, "chip")}
          ${link(SITE.cv, "chip")}
        </div>
        <div class="footer-bar label">
          <span>tint. — ${SITE.city}, ${SITE.gmtLabel}</span>
          <span>Designed in Figma · © ${SITE.year} ${SITE.name}</span>
        </div>
      </div>`;
  }

  /* ---- Contact links used elsewhere on a page ---- */
  document.querySelectorAll("[data-contact]").forEach(el => {
    const item = SITE[el.dataset.contact];
    if (!item) return;
    if (item.href) { el.setAttribute("href", item.href); el.querySelector("[data-contact-text]") && (el.querySelector("[data-contact-text]").textContent = item.text); }
  });

  /* ---- Live local time ---- */
  const clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timeZone });
    const tick = () => clocks.forEach(c => c.textContent = `${SITE.city} ${fmt.format(new Date())} ${SITE.gmtLabel}`);
    tick(); setInterval(tick, 20000);
  }

  /* ---- Work index filters ---- */
  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach(chip => chip.addEventListener("click", () => {
    const value = chip.dataset.filter;
    filters.forEach(c => c.setAttribute("aria-pressed", c === chip));
    document.querySelectorAll("[data-tags]").forEach(row => {
      row.hidden = value !== "all" && !row.dataset.tags.split(" ").includes(value);
    });
  }));
})();
