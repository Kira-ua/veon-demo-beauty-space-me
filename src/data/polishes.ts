// Шість робіт студії. Ключ збігається з токеном --field-<key> у tokens.css.
import p21 from "../assets/works/32021.jpg";
import p22 from "../assets/works/32022.jpg";
import p23 from "../assets/works/32023.jpg";
import p24 from "../assets/works/32024.jpg";
import p25 from "../assets/works/32025.jpg";
import p26 from "../assets/works/32026.jpg";
import n21 from "../assets/nails/32021.webp";
import n22 from "../assets/nails/32022.webp";
import n23 from "../assets/nails/32023.webp";
import n24 from "../assets/nails/32024.webp";
import n25 from "../assets/nails/32025.webp";
import n26 from "../assets/nails/32026.webp";

export const polishes = [
  { key: "lime", name: "салатовий", photo: p21, nail: n21, pos: "50% 40%", posM: "50% 40%", work: "32% 50%", workM: "32% 50%",
    caption: "Салатовий із написом", alt: "Салатовий манікюр, на одному нігті напис Yes you can" },
  { key: "milk", name: "молочно-рожевий", photo: p22, nail: n22, pos: "50% 30%", posM: "50% 30%", work: "30% 30%", workM: "30% 30%",
    caption: "Молочно-рожевий, видовжена форма", alt: "Молочно-рожевий манікюр на довгих нігтях мигдалевидної форми" },
  { key: "berry", name: "малиновий", photo: p23, nail: n23, pos: "50% 60%", posM: "50% 62%", work: "60% 62%", workM: "62% 62%",
    caption: "Малиновий і ніготь із кольоровим декором", alt: "Малиновий манікюр, один ніготь прозорий із кольоровими штрихами" },
  { key: "petal", name: "білі пелюстки", photo: p24, nail: n24, pos: "50% 50%", posM: "50% 45%", work: "62% 50%", workM: "62% 50%",
    caption: "Білі пелюстки на рожевому", alt: "Манікюр із білим малюнком пелюсток на ніжно-рожевому тлі" },
  { key: "lilac", name: "бузковий", photo: p25, nail: n25, pos: "50% 55%", posM: "50% 55%", work: "60% 52%", workM: "60% 52%",
    caption: "Бузковий із білою геометрією", alt: "Бузковий манікюр із білим геометричним малюнком" },
  { key: "grey", name: "сіро-бежевий", photo: p26, nail: n26, pos: "50% 42%", posM: "50% 45%", work: "60% 45%", workM: "60% 45%",
    caption: "Сіро-бежевий із білими лініями", alt: "Манікюр із сіро-бежевим покриттям і тонкими білими лініями" },
];

const byKey = (key: string) => polishes.find((p) => p.key === key)!;
// Зустрічні пари: рука зліва, рука справа.
export const pairs = [["grey", "berry"], ["lilac", "lime"], ["petal", "milk"]].map((pair) => pair.map(byKey));
