// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}


// Cursor-following light effect
const cursorGlow = document.querySelector(".cursor-glow");
const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
);
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if (cursorGlow && finePointer.matches && !reduceMotion.matches) {
  let framePending = false;

  window.addEventListener("pointermove", event => {
    if (framePending) return;

    framePending = true;

    requestAnimationFrame(() => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;

      document.body.classList.add("cursor-active");
      framePending = false;
    });
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    document.body.classList.remove("cursor-active");
  });
}


// Scroll reveal animations
if (!reduceMotion.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");

  const elements = document.querySelectorAll(
    ".hero .eyebrow, .hero h1, .hero .hero-copy, " +
    ".hero .hero-actions, .section-heading, .about-grid > *, " +
    ".skill-grid > *, .project-card, .contact-panel"
  );

  elements.forEach((element, index) => {
    element.classList.add("motion-in");

    element.style.setProperty(
      "--motion-delay",
      `${(index % 4) * 90}ms`
    );
  });

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  elements.forEach(element => observer.observe(element));
}
