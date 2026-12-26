const inPages = location.pathname.includes("/pages/");
const base = inPages ? "../" : "";
const page = name => `${base}pages/${name}`;
const home = `${base}index.html`;
const logo = `${base}kenlogo.jpg`;
const header = `
<header class="site-header" id="header">
<a class="brand" href="${home}" aria-label="KENAME Sport home"><span class="brand-word">KENAME</span><img class="brand-logo" src="${logo}" alt="KENAME logo"></a>
<nav class="nav" id="mainNav" aria-label="Main navigation">
<a class="nav-link" href="${home}">Home</a>
<div class="nav-group"><button class="nav-dropdown-toggle" type="button" aria-expanded="false">Who We Are <span class="chevron" aria-hidden="true"></span></button><div class="dropdown-menu"><a href="${page("our-vision.html")}">Our Vision</a><a href="${page("behind-the-name.html")}">Behind the Name</a><a href="${page("meet-the-founder.html")}">Meet the Founder</a></div></div>
<div class="nav-group"><button class="nav-dropdown-toggle" type="button" aria-expanded="false">Our Framework <span class="chevron" aria-hidden="true"></span></button><div class="dropdown-menu"><a href="${page("matchday.html")}">Matchday</a><a href="${page("travel.html")}">Travel</a><a href="${page("media.html")}">Media</a><a href="${page("consulting.html")}">Consulting</a></div></div>
<div class="nav-group"><button class="nav-dropdown-toggle" type="button" aria-expanded="false">Shop <span class="chevron" aria-hidden="true"></span></button><div class="dropdown-menu"><a href="${page("kename-fc.html")}">KENAME FC</a></div></div>
<a class="nav-contact-mobile" href="${home}#contact">Contact</a>
</nav>
<div class="header-actions">
<a class="nav-cart" href="${page("kename-fc.html")}" aria-label="Shopping cart, KENAME FC store coming soon" title="KENAME FC shopping cart">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8h13l1 13h-15l1-13Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
</a>
<a class="nav-contact" href="${home}#contact">Contact</a>
</div>
<button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
</header>`;
const footer = `
<footer class="site-footer"><div class="footer-main">
<div class="footer-brand"><a class="brand footer-logo-link" href="${home}" aria-label="KENAME Sport home"><img class="footer-brand-logo" src="${logo}" alt="KENAME logo"></a><div class="social-row" aria-label="KENAME Sport social media">
<a href="https://www.instagram.com/kenamesport" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a>
<a href="https://www.tiktok.com/@kenamesport" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 7.1a6.3 6.3 0 0 1-4.1-1.5v8.1a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.8 2.5V2.5h3.2c.2 2 1.7 3.6 4.1 3.8z"/></svg></a>
<a href="https://www.facebook.com/kenamesport" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v1.8H7v3.1h2.9v8z"/></svg></a>
<a href="https://www.linkedin.com/company/kenamesport" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6M3.7 10h3v10h-3zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z"/></svg></a>
<a href="https://www.youtube.com/@kenamesport" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.9a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9M9.8 15.5v-7l6 3.5z"/></svg></a>
</div></div>
<div class="footer-col"><h4>WHO WE ARE</h4><a href="${page("our-vision.html")}">Our Vision</a><a href="${page("behind-the-name.html")}">Behind the Name</a><a href="${page("meet-the-founder.html")}">Meet the Founder</a></div>
<div class="footer-col"><h4>OUR FRAMEWORK</h4><a href="${page("matchday.html")}">Matchday</a><a href="${page("travel.html")}">Travel</a><a href="${page("media.html")}">Media</a><a href="${page("consulting.html")}">Consulting</a></div>
<div class="footer-col"><h4>SHOP</h4><a href="${page("kename-fc.html")}">KENAME FC</a></div>

</div><div class="footer-bottom"><span>© 2026 KENAME Sport LTD Liability Co. All Rights Reserved.</span><span><a href="${page("privacy.html")}">Privacy Policy</a><a href="${page("terms.html")}">Terms</a></span></div></footer>`;
document.getElementById("site-header")?.insertAdjacentHTML("afterbegin", header);
document.getElementById("site-footer")?.insertAdjacentHTML("afterbegin", footer);
const headerEl = document.getElementById("header");
addEventListener("scroll", () => headerEl?.classList.toggle("scrolled", scrollY > 35), { passive: true });
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
toggle?.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); });
document.querySelectorAll(".nav-dropdown-toggle").forEach(button => button.addEventListener("click", () => { const group = button.closest(".nav-group"); const open = group.classList.toggle("dropdown-open"); button.setAttribute("aria-expanded", String(open)); document.querySelectorAll(".nav-group").forEach(other => { if (other !== group) { other.classList.remove("dropdown-open"); other.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false"); } }); }));
document.addEventListener("click", event => { if (!event.target.closest(".nav-group")) document.querySelectorAll(".nav-group").forEach(group => { group.classList.remove("dropdown-open"); group.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false"); }); });
document.addEventListener("keydown", event => { if (event.key === "Escape") { nav?.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false"); document.querySelectorAll(".nav-group").forEach(group => { group.classList.remove("dropdown-open"); group.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false"); }); } });
document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener("click", event => event.preventDefault()));

/* Apply distinct entrance motion to interior pages and scroll reveals on the homepage */
const isHomePage = !inPages && (location.pathname === "/" || location.pathname.endsWith("/index.html"));
if (isHomePage) {
  document.body.classList.add("home-page");
  const sections = Array.from(document.querySelectorAll("main > section"));
  const start = sections.findIndex(section => section.id === "destinations");
  const end = sections.findIndex(section => section.classList.contains("partners"));
  if (start >= 0 && end >= start) {
    const revealSections = sections.slice(start, end + 1);
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
      revealSections.forEach(section => {
        section.classList.add("home-scroll-reveal");
        revealObserver.observe(section);
      });
    } else {
      revealSections.forEach(section => section.classList.add("is-visible"));
    }
  }
}


/* Saturdays Football: accessible full-page event gallery overlay. */
(() => {
  const overlay = document.getElementById("saturdays-gallery");
  const opener = document.querySelector('[data-event-open="saturdays-gallery"]');
  if (!overlay || !opener) return;
  const closeButtons = overlay.querySelectorAll("[data-event-close]");
  const track = overlay.querySelector("#saturdays-photo-track");
  const previous = overlay.querySelector(".gallery-prev");
  const next = overlay.querySelector(".gallery-next");
  let returnFocus = null;
  const close = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("event-overlay-open");
    returnFocus?.focus();
  };
  const open = () => {
    returnFocus = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("event-overlay-open");
    overlay.querySelector(".event-overlay-close")?.focus();
  };
  opener.addEventListener("click", open);
  closeButtons.forEach(button => button.addEventListener("click", close));
  document.addEventListener("keydown", event => {
    if (!overlay.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "Tab") {
      const focusable = [...overlay.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  const scrollGallery = direction => {
    if (!track) return;
    const photo = track.querySelector("figure");
    const distance = photo ? photo.getBoundingClientRect().width + 18 : track.clientWidth * .8;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };
  previous?.addEventListener("click", () => scrollGallery(-1));
  next?.addEventListener("click", () => scrollGallery(1));
})();


/* Targeted scroll-progress text reveal with a continuous 135-degree gradient sweep. */
(() => {
  const wanted = new Set([
    "EXPERIENCE HER GAME",
    "WHERE THE GAME TAKES YOU",
    "HER GAME IS THE BEGINNING",
    "OUR FRAMEWORK",
    "KENAME IN THE NEWS",
    "WHERE WE'VE BEEN",
    "OUR PARTNERS",
    "LET'S BUILD SOMETHING TOGETHER",
    "OUR VISION",
    "BEHIND THE NAME",
    "MEET THE FOUNDER",
    "MATCHDAY",
    "TRAVEL",
    "MEDIA",
    "CONSULTING",
    "KENAME FC",
    "COMING SOON"
  ]);
  const normalize = heading => {
    /* A BR has no textContent of its own; turn it into a real word boundary. */
    const copy = heading.cloneNode(true);
    copy.querySelectorAll("br").forEach(br => br.replaceWith(document.createTextNode(" ")));
    return (copy.innerText || copy.textContent)
      .replace(/[↗.]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();
  };
  const targets = [];
  document.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach(heading => {
    if (!wanted.has(normalize(heading))) return;
    if (heading.closest(".site-header,.site-footer,.eco-card-copy")) return;
    if (heading.dataset.scrollRevealReady === "true") return;
    heading.dataset.scrollRevealReady = "true";

    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let wordIndex = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) fragment.appendChild(document.createTextNode(part));
        else {
          const word = document.createElement("span");
          word.className = "scroll-reveal-word";
          word.dataset.wordIndex = String(wordIndex++);
          word.textContent = part;
          fragment.appendChild(word);
        }
      });
      node.parentNode.replaceChild(fragment, node);
    });
    if (wordIndex) {
      heading.classList.add("scroll-text-reveal");
      if ([
        "WHERE THE GAME TAKES YOU",
        "OUR FRAMEWORK",
        "KENAME IN THE NEWS",
        "WHERE WE'VE BEEN",
        "OUR PARTNERS"
      ].includes(normalize(heading))) heading.classList.add("scroll-text-reveal-grey-start");
      heading.dataset.wordCount = String(wordIndex);
      targets.push(heading);
    }
  });
  if (!targets.length) return;

  const clamp = value => Math.max(0, Math.min(1, value));
  const update = () => {
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const pageHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const atPageBottom = window.scrollY + viewport >= pageHeight - 8;
    targets.forEach(heading => {
      const rect = heading.getBoundingClientRect();
      const start = viewport * 0.88;
      const finish = viewport * 0.28;
      const progress = atPageBottom ? 1 : clamp((start - rect.top) / (start - finish));
      const count = Number(heading.dataset.wordCount || 1);
      heading.style.setProperty("--heading-width", rect.width + "px");
      heading.querySelectorAll(".scroll-reveal-word").forEach(word => {
        const index = Number(word.dataset.wordIndex);
        const wordRect = word.getBoundingClientRect();
        const wordProgress = clamp(progress * count - index);
        word.style.setProperty("--word-progress-pct", (wordProgress * 100).toFixed(2) + "%");
        word.style.setProperty("--word-offset", (rect.left - wordRect.left) + "px");
      });
    });
  };

  let ticking = false;
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate, { passive: true });
  addEventListener("load", requestUpdate, { passive: true });
  document.fonts?.ready?.then(requestUpdate);
  requestUpdate();
})();
