
/* ==========================================
   ABIODUN AT 50 — WEBSITE INTERACTIONS
   ========================================== */

/* HYM N LANGUAGE SWITCHER */

const languageTabs = [
  ...document.querySelectorAll(".language-switcher [role='tab']")
];

const hymnPanels = [
  ...document.querySelectorAll(".hymn-copy[role='tabpanel']")
];

function showLanguage(selectedTab) {
  if (!selectedTab) return;

  languageTabs.forEach((tab) => {
    const isActive = tab === selectedTab;

    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  hymnPanels.forEach((panel) => {
    panel.hidden =
      panel.id !== selectedTab.getAttribute("aria-controls");
  });
}

languageTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    showLanguage(tab);
  });

  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;

    event.preventDefault();

    const direction = event.key === "ArrowRight" ? 1 : -1;

    const nextIndex =
      (index + direction + languageTabs.length) %
      languageTabs.length;

    const nextTab = languageTabs[nextIndex];

    showLanguage(nextTab);
    nextTab.focus();
  });
});

/* MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const pageNav = document.querySelector(".page-nav");

if (menuToggle && pageNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = pageNav.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  pageNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      pageNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

/* CLOSE MOBILE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {
  if (!menuToggle || !pageNav) return;

  if (
    !menuToggle.contains(event.target) &&
    !pageNav.contains(event.target)
  ) {
    pageNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pageNav && menuToggle) {
    pageNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});
