// Мазок лаку: новий колір і фото відкриваються знизу вгору, потім колір стає кольором усієї сторінки.
const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const phone = window.matchMedia("(max-width: 700px)");
const frame = document.querySelector<HTMLElement>("[data-hero-photo]")!;
const footer = document.querySelector<HTMLElement>("[data-footer]")!;
const status = document.querySelector<HTMLElement>("[data-status]")!;
const nails = [...document.querySelectorAll<HTMLButtonElement>("[data-palette] .nail")];

const photos = new Map<string, HTMLElement>();
const first = frame.querySelector<HTMLElement>("[data-photo]")!;
photos.set(first.dataset.photo!, first);

function photo(key: string): HTMLElement {
  let el = photos.get(key);
  if (!el) {
    const tpl = document.querySelector<HTMLTemplateElement>(`[data-photo-template="${key}"]`)!;
    el = document.importNode(tpl.content, true).querySelector<HTMLElement>("[data-photo]")!;
    photos.set(key, el);
  }
  return el;
}

let current = first.dataset.photo!;
let turn = 0;
let stop: (() => void) | null = null;

function settle(key: string) {
  frame.replaceChildren(photo(key));
  root.style.setProperty("--color-field", `var(--field-${key})`);
  current = key;
}

async function pick(btn: HTMLButtonElement) {
  const key = btn.dataset.key!;
  const mine = ++turn;
  stop?.();
  for (const n of nails) n.setAttribute("aria-pressed", String(n.dataset.key === key));
  for (const t of document.querySelectorAll("[data-picked]")) t.textContent = btn.dataset.name!;
  status.textContent = `Обрано: ${btn.dataset.name}`;
  if (key === current) return;

  const next = photo(key);
  await next.querySelector("img")!.decode().catch(() => {});
  if (mine !== turn) return;
  if (reduced.matches) return settle(key);

  const section = btn.closest("section")!;
  const stroke = section.querySelector<HTMLElement>("[data-stroke]")!;
  const layers = [stroke];
  stroke.style.backgroundColor = `var(--field-${key})`;
  if (section.contains(frame)) {
    frame.append(next);
    layers.push(next);
  } else {
    stroke.style.bottom = `${-footer.offsetHeight}px`;
  }
  root.dataset.painting = "";
  // Поле й фото мають різну висоту: рахуємо від спільного нижнього краю, щоб мазок ішов однією лінією.
  const { top, height } = stroke.getBoundingClientRect();
  const runs = layers.map((el) => {
    const offset = el.getBoundingClientRect().top - top;
    return el.animate([{ clipPath: `inset(${height - offset}px 0 0 0)` }, { clipPath: `inset(${-offset}px 0 0 0)` }], {
      duration: phone.matches ? 420 : 600, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both",
    });
  });
  const clear = () => {
    stop = null;
    runs.forEach((r) => r.cancel());
    delete root.dataset.painting;
  };
  stop = () => { clear(); if (current !== key) next.remove(); };
  try {
    await Promise.all(runs.map((r) => r.finished));
  } catch { return; }
  if (mine !== turn) return;
  settle(key);
  clear();
}

for (const n of nails) {
  n.addEventListener("click", () => void pick(n));
  n.addEventListener("pointerenter", () => photo(n.dataset.key!), { once: true });
}

// Решта пʼять фото: після повного завантаження сторінки, у вільний час.
const warm = () => {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const run = () => nails.forEach((n) => photo(n.dataset.key!));
  "requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 3000 }) : setTimeout(run, 500);
};
document.readyState === "complete" ? warm() : window.addEventListener("load", warm, { once: true });
export {};
