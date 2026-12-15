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
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = languageTabs[(index + direction + languageTabs.length) % languageTabs.length];
    showLanguage(nextTab);
    nextTab.focus();
  });
});
