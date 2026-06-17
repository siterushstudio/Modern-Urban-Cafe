/**
 * Modern Urban Cafe — Full Menu Page
 */
(function () {
  "use strict";

  const C = SITE_CONFIG;
  const M = typeof MENU_CONFIG !== "undefined" ? MENU_CONFIG : {};
  let activeCategory = 0;
  let closeMobileNav = function () {};

  function applyTheme() {
    const { colors, fonts, borderRadius, animation } = C.theme;
    const root = document.documentElement;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`, value);
    });

    root.style.setProperty("--font-display", fonts.display);
    root.style.setProperty("--font-body", fonts.body);
    root.style.setProperty("--radius-sm", borderRadius.sm);
    root.style.setProperty("--radius-md", borderRadius.md);
    root.style.setProperty("--radius-lg", borderRadius.lg);
    root.style.setProperty("--radius-xl", borderRadius.xl);
    root.style.setProperty("--radius-full", borderRadius.full);
    root.style.setProperty("--duration", animation.duration);
    root.style.setProperty("--ease", animation.easing);

    if (C.theme.mode === "light") {
      document.body.classList.add("theme-light");
    }
  }

  function createImage(src, alt, className) {
    const img = document.createElement("img");
    img.className = className;
    img.src = src;
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function renderMenuCard(item, currency) {
    const article = document.createElement("article");
    article.className = "menu-card menu-card--full reveal is-visible";
    article.innerHTML = `
      <div class="menu-card__thumb-wrap menu-card__thumb-wrap--full">
        ${createImage(item.image.url, item.image.alt, "menu-card__thumb").outerHTML}
      </div>
      <div class="menu-card__body">
        <h4 class="menu-card__name">${item.name}</h4>
        <p class="menu-card__desc">${item.description}</p>
        <span class="menu-card__price">${currency}${item.price}</span>
      </div>
    `;
    return article;
  }

  function renderItems(categoryIndex) {
    const grid = document.getElementById("menu-items-grid");
    const m = M;
    const category = m.categories[categoryIndex];
    const currency = m.currency || "₹";

    if (!grid || !category) return;

    grid.innerHTML = "";
    grid.style.opacity = "0";
    grid.style.transform = "translateY(12px)";

    category.items.forEach((item, i) => {
      const card = renderMenuCard(item, currency);
      card.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`;
      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      grid.style.transition = "opacity 0.4s var(--ease), transform 0.4s var(--ease)";
      grid.style.opacity = "1";
      grid.style.transform = "translateY(0)";
    });
  }

  function setActiveCategory(index, updateHash) {
    const m = M;
    if (!m.categories[index]) return;

    activeCategory = index;
    const tabs = document.querySelectorAll(".menu-full__tab");

    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    renderItems(index);

    if (updateHash !== false && m.categories[index].id) {
      history.replaceState(null, "", `#${m.categories[index].id}`);
    }
  }

  function getCategoryIndexFromHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return 0;
    const idx = M.categories.findIndex((c) => c.id === hash);
    return idx >= 0 ? idx : 0;
  }

  function renderCategories() {
    const container = document.getElementById("menu-categories");
    const m = M;

    m.categories.forEach((category, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `menu-full__tab${i === activeCategory ? " is-active" : ""}`;
      btn.textContent = category.name;
      btn.dataset.index = i;
      btn.dataset.id = category.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === activeCategory ? "true" : "false");
      btn.addEventListener("click", () => setActiveCategory(i));
      container.appendChild(btn);
    });
  }

  function renderNavbar() {
    const logoEl = document.getElementById("navbar-logo");
    const { logo } = C.site;

    if (logo.type === "image" && logo.image) {
      const img = createImage(logo.image, logo.imageAlt, "navbar__logo-img");
      img.loading = "eager";
      logoEl.appendChild(img);
    } else {
      logoEl.innerHTML = `<span class="navbar__logo-text">${logo.text || C.site.name}</span>`;
    }

    const nav = document.getElementById("navbar-nav");
    const mobileNav = document.getElementById("navbar-mobile-nav");
    const m = M;

    m.categories.forEach((cat, i) => {
      const a = document.createElement("a");
      a.className = "navbar__link";
      a.href = `#${cat.id}`;
      a.textContent = cat.name;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveCategory(i);
        document.getElementById("menu-items-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.appendChild(a);

      const ma = document.createElement("a");
      ma.className = "navbar__mobile-link";
      ma.href = `#${cat.id}`;
      ma.textContent = cat.name;
      ma.addEventListener("click", (e) => {
        e.preventDefault();
        closeMobileNav();
        setActiveCategory(i);
      });
      mobileNav.appendChild(ma);
    });

    const cta = document.getElementById("navbar-cta");
    cta.textContent = C.navbar.cta.label;
    cta.href = "index.html" + (C.navbar.cta.href || "#contact");
  }

  function renderPageHeader() {
    const p = M.page || {};
    document.getElementById("menu-page-title").textContent = p.title || "Our Menu";
    document.getElementById("menu-page-subtitle").textContent = p.subtitle || "";

    const back = document.getElementById("menu-back");
    back.href = p.backHref || "index.html";
    document.getElementById("menu-back-label").textContent = p.backLabel || "Back to Home";
  }

  function renderFooter() {
    const footer = document.getElementById("footer");
    footer.innerHTML = `
      <div class="container">
        <div class="footer__bottom footer__bottom--center">
          <p class="footer__copyright">${C.footer.copyright}</p>
          <a href="${M.page?.backHref || "index.html"}" class="footer__back-link">${M.page?.backLabel || "Back to Home"}</a>
        </div>
      </div>
    `;
  }

  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("navbar-toggle");
    const mobile = document.getElementById("navbar-mobile");
    let savedScrollY = 0;

    closeMobileNav = function () {
      toggle.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
      toggle.classList.remove("is-active");
      navbar.classList.remove("navbar--menu-open");
      mobile.setAttribute("aria-hidden", "true");
      document.body.classList.remove("nav-open");
      document.body.style.top = "";
      window.scrollTo(0, savedScrollY);
    };

    function openMobileNav() {
      savedScrollY = window.scrollY;
      toggle.setAttribute("aria-expanded", "true");
      mobile.classList.add("is-open");
      toggle.classList.add("is-active");
      navbar.classList.add("navbar--menu-open");
      mobile.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
      document.body.style.top = `-${savedScrollY}px`;
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeMobileNav();
      else openMobileNav();
    });

    document.getElementById("navbar-mobile-close")?.addEventListener("click", closeMobileNav);
    mobile.addEventListener("click", (e) => {
      if (e.target === mobile) closeMobileNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobile.classList.contains("is-open")) closeMobileNav();
    });

    window.addEventListener("hashchange", () => {
      setActiveCategory(getCategoryIndexFromHash(), false);
    });
  }

  function initStickyCategories() {
    const wrap = document.getElementById("menu-categories-wrap");
    const navbar = document.getElementById("navbar");
    if (!wrap) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        wrap.classList.toggle("is-stuck", !entry.isIntersecting);
      },
      { rootMargin: `-${navbar.offsetHeight}px 0px 0px 0px`, threshold: 0 }
    );

    const sentinel = document.createElement("div");
    sentinel.className = "menu-full__sentinel";
    wrap.parentNode.insertBefore(sentinel, wrap);
    observer.observe(sentinel);
  }

  function init() {
    applyTheme();
    renderPageHeader();
    renderNavbar();
    renderCategories();
    renderFooter();
    initNavbar();
    initStickyCategories();

    activeCategory = getCategoryIndexFromHash();
    setActiveCategory(activeCategory, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
