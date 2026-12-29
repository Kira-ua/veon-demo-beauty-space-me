// Без JavaScript вкладки — якорі до пʼяти відкритих панелей; скрипт додає ролі, стрілки та перемикання.
const list = document.querySelector<HTMLElement>("[data-tabs]")!;
const tabs = [...list.querySelectorAll<HTMLAnchorElement>(".tab")];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const panelOf = (t: HTMLAnchorElement) => document.getElementById(t.hash.slice(1))!;

list.setAttribute("role", "tablist");
for (const t of tabs) {
  const p = panelOf(t);
  t.setAttribute("role", "tab");
  t.setAttribute("aria-controls", p.id);
  p.setAttribute("role", "tabpanel");
  p.setAttribute("aria-labelledby", t.id);
}

function select(tab: HTMLAnchorElement, animate = true) {
  for (const t of tabs) {
    const on = t === tab;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    panelOf(t).classList.toggle("is-active", on);
  }
  list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduced.matches ? "auto" : "smooth" });
  if (animate && !reduced.matches) {
    panelOf(tab).animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.7,.2,1)" });
  }
}

const isOn = (t: HTMLAnchorElement) => t.classList.contains("is-active");
tabs.forEach((t, i) => {
  t.addEventListener("click", (e) => {
    e.preventDefault();
    if (!isOn(t)) select(t);
    document.getElementById("poslugy")!.scrollIntoView({ block: "start" });
  });
  t.addEventListener("keydown", (e) => {
    const to = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (e.key === " ") { e.preventDefault(); t.click(); }
    if (to === undefined) return;
    e.preventDefault();
    select(tabs[to]);
    tabs[to].focus({ preventScroll: true });
  });
});

const deep = tabs.find((t) => t.hash === location.hash);
select(deep ?? tabs[0], false);
if (deep) document.getElementById("poslugy")!.scrollIntoView({ block: "start" });
export {};
