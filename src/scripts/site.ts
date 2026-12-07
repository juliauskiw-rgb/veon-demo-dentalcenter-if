// Homepage interactions: mobile menu, directions switcher, branch choice for calls, active nav item.
// Everything works as plain links and visible content without JS; this only enhances.

const desktop = window.matchMedia("(min-width: 1024px)");

/* Mobile menu */
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const nav = document.getElementById("site-nav");
const label = document.querySelector<HTMLElement>("[data-menu-label]");
function setMenu(open: boolean, focusBack = false): void {
  if (!toggle || !nav) return;
  toggle.setAttribute("aria-expanded", String(open));
  nav.dataset.open = String(open);
  if (label) label.textContent = open ? "Закрити меню" : "Відкрити меню";
  if (!open && focusBack) toggle.focus();
}
toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a[href^='#']")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") setMenu(false, true);
});
desktop.addEventListener("change", () => setMenu(false));

/* Directions: one open panel on desktop, accordion on phones */
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-dir-tab]"));
function openDir(tab: HTMLButtonElement): void {
  const isOpen = tab.getAttribute("aria-expanded") === "true";
  if (isOpen && desktop.matches) return;
  for (const t of tabs) {
    const open = t === tab ? !isOpen : false;
    t.setAttribute("aria-expanded", String(open));
    const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
    if (panel) panel.dataset.open = String(open);
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => openDir(tab));
  tab.addEventListener("keydown", (e) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next?.focus();
    if (desktop.matches && next) openDir(next);
  });
});
desktop.addEventListener("change", () => {
  if (desktop.matches && !tabs.some((t) => t.getAttribute("aria-expanded") === "true") && tabs[0]) openDir(tabs[0]);
});

/* "Подзвонити" on phones: choose a branch first */
const dialog = document.getElementById("call-dialog") as HTMLDialogElement | null;
document.querySelectorAll<HTMLAnchorElement>("[data-call-open]").forEach((a) => {
  a.addEventListener("click", (e) => {
    if (!dialog || typeof dialog.showModal !== "function") return;
    e.preventDefault();
    dialog.showModal();
  });
});
dialog?.querySelector("[data-call-close]")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});

/* Active nav item while scrolling */
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
if ("IntersectionObserver" in window && links.length) {
  const byId = new Map(links.map((l) => [l.hash.slice(1), l]));
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      links.forEach((l) => l.removeAttribute("aria-current"));
      byId.get(en.target.id)?.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
