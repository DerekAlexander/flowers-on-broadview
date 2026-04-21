const siteHeader = document.querySelector(".site-header");
const menuToggleButton = document.querySelector(".menu-toggle");
const menuCloseButton = document.querySelector(".menu-close");
const mobileDrawer = document.querySelector(".mobile-drawer");
const mobileOverlay = document.querySelector(".mobile-overlay");
const mobileNavLinks = document.querySelectorAll(".mobile-nav a");
const firstMobileLink = mobileNavLinks[0];
const revealElements = document.querySelectorAll(".reveal");

const toggleMenu = (open) => {
  const shouldOpen = Boolean(open);
  document.body.classList.toggle("menu-open", shouldOpen);
  menuToggleButton?.setAttribute("aria-expanded", String(shouldOpen));
  mobileDrawer?.setAttribute("aria-hidden", String(!shouldOpen));
  mobileOverlay?.setAttribute("aria-hidden", String(!shouldOpen));

  if (shouldOpen) {
    firstMobileLink?.focus();
  } else {
    menuToggleButton?.focus();
  }
};

menuToggleButton?.addEventListener("click", () => {
  const isOpen = document.body.classList.contains("menu-open");
  toggleMenu(!isOpen);
});

menuCloseButton?.addEventListener("click", () => toggleMenu(false));
mobileOverlay?.addEventListener("click", () => toggleMenu(false));

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleMenu(false);
  }
});

window.addEventListener("scroll", () => {
  if (!siteHeader) {
    return;
  }
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 14);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (mobileDrawer) {
  mobileDrawer.setAttribute("tabindex", "-1");
  mobileDrawer.setAttribute("aria-hidden", "true");
}

if (mobileOverlay) {
  mobileOverlay.setAttribute("aria-hidden", "true");
}
