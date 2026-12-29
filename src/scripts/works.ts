// Стрічка робіт: кнопки гортають парами (на телефоні — по кадру); руки пари зустрічаються один раз.
const strip = document.querySelector<HTMLElement>("[data-strip]")!;
const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-step]")];
const phone = window.matchMedia("(max-width: 1023px)");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const pairs = [...strip.querySelectorAll<HTMLElement>("[data-pair]")];

const stops = () => {
  const items = phone.matches ? [...strip.querySelectorAll<HTMLElement>("figure")] : pairs;
  const origin = items[0].getBoundingClientRect().left;
  return items.map((el) => el.getBoundingClientRect().left - origin);
};
const end = () => strip.scrollWidth - strip.clientWidth;

function sync() {
  buttons[0].setAttribute("aria-disabled", String(strip.scrollLeft < 8));
  buttons[1].setAttribute("aria-disabled", String(strip.scrollLeft > end() - 8));
}
for (const b of buttons) {
  b.addEventListener("click", () => {
    if (b.getAttribute("aria-disabled") === "true") return;
    const x = strip.scrollLeft;
    const s = stops();
    const left = b.dataset.step === "1" ? s.find((v) => v > x + 8) ?? end() : s.reverse().find((v) => v < x - 8) ?? 0;
    strip.scrollTo({ left, behavior: reduced.matches ? "auto" : "smooth" });
  });
}
strip.addEventListener("scroll", sync, { passive: true });
window.addEventListener("resize", sync);
sync();

// Кадри за правим краєм стрічки браузер відкладає до гортання: готуємо всі шість, щойно блок наближається.
if ("IntersectionObserver" in window) {
  const near = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    near.disconnect();
    for (const img of strip.querySelectorAll("img")) { img.loading = "eager"; }
  }, { rootMargin: "1000px 0px" });
  near.observe(strip);
}

if (!reduced.matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-met");
      io.unobserve(e.target);
    }
  }, { threshold: 0.15 });
  for (const p of pairs) { p.classList.add("will-meet"); io.observe(p); }
}
export {};
