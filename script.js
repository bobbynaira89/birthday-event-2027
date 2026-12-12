const pageTabs = [...document.querySelectorAll("[data-tab-link]")];
const panels = [...document.querySelectorAll("[data-tab-panel]")];
const validTabs = new Set(panels.map((panel) => panel.id));

function showPage(tabName, updateHistory = true) {
  const activeTab = validTabs.has(tabName) ? tabName : "home";

  panels.forEach((panel) => {
    panel.hidden = panel.id !== activeTab;
  });

  pageTabs.forEach((tab) => {
    if (tab.closest(".tab-bar")) {
      if (tab.dataset.tabLink === activeTab) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    }
  });

  if (updateHistory) {
    history.pushState(null, "", `#${activeTab}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

pageTabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(tab.dataset.tabLink);
  });
});

window.addEventListener("popstate", () => {
  showPage(location.hash.slice(1), false);
});

const languageTabs = [...document.querySelectorAll(".language-switcher [role='tab']")];
const hymnPanels = [...document.querySelectorAll(".hymn-copy[role='tabpanel']")];

function showLanguage(selectedTab) {
  languageTabs.forEach((tab) => {
    const isActive = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  hymnPanels.forEach((panel) => {
    panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
  });
}

languageTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showLanguage(tab));
  tab.addEventListener("keydown", (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = languageTabs[(index + direction + languageTabs.length) % languageTabs.length];
    showLanguage(nextTab);
    nextTab.focus();
  });
});

showPage(location.hash.slice(1), false);
