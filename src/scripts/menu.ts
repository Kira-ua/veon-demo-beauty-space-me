// Меню на телефоні — нативний <details>; скрипт лише закриває його після вибору, Escape і дотику поза ним.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]")!;
menu.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) menu.open = false; });
document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")!.focus(); }
});
export {};
