// The Imprint of Florida — interactions
// Progressive enhancement: everything is visible and usable without JS.

document.documentElement.classList.add("js");

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile nav ---------------------------------------------------------- */
const toggle = document.getElementById("nav-toggle");
const nav = document.getElementById("site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* Scroll reveals ------------------------------------------------------ */
const revealEls = document.querySelectorAll(".reveal");

if (prefersReduced || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min((i % 4) * 70, 210)}ms`;
    io.observe(el);
  });
}

/* Hero fingerprint draw-in -------------------------------------------- */
const heroPaths = document.querySelectorAll(".fp-hero .fp-ridges path");

if (!prefersReduced && heroPaths.length) {
  heroPaths.forEach((path, i) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    path.style.transition = `stroke-dashoffset 1.15s cubic-bezier(0.16, 1, 0.3, 1) ${0.12 + i * 0.028}s`;
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroPaths.forEach((path) => {
        path.style.strokeDashoffset = "0";
      });
    });
  });
}

/* Event stat count-up -------------------------------------------------- */
const counters = document.querySelectorAll("[data-count]");

if (!prefersReduced && counters.length && "IntersectionObserver" in window) {
  const fmt = new Intl.NumberFormat("en-US");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const start = performance.now();
        const dur = 1400;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt.format(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => io.observe(el));
}
