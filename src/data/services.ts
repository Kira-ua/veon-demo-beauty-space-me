// Прайс: лише позиції з company.products_services. Ціни у гривнях.
export interface Row { name: string; master?: string; top?: string; only?: string; level?: string; time: string }
export interface Direction {
  id: string; tab: string; title: string;
  lead: { name: string; prices: { value: string; from?: boolean; note: string }[]; time?: string };
  rows?: Row[];
  ask?: string;
}
const TOP = "Top-master";

export const directions: Direction[] = [
  {
    id: "manikyur", tab: "Манікюр", title: "Комплекс манікюру від 900 грн",
    lead: { name: "Зняття, манікюр, покриття", prices: [{ value: "900", note: "грн, Master" }, { value: "1000", note: "грн, Top-master" }], time: "2 год 30 хв" },
    rows: [
      { name: "Манікюр без покриття", master: "450", top: "450", time: "1 год" },
      { name: "Покриття гель-лаком зі зняттям", master: "700", top: "700", time: "1 год 30 хв" },
      { name: "Нарощення: зняття, манікюр, нарощення, покриття", only: "1200", level: TOP, time: "3 год" },
      { name: "Корекція нарощених або укріплених нігтів", only: "1100", level: TOP, time: "2 год 30 хв" },
      { name: "Укріплення гелем", master: "150", top: "200", time: "30 хв" },
      { name: "Френч", only: "200", level: TOP, time: "50 хв" },
      { name: "Дизайн", only: "від 50", time: "30 хв" },
      { name: "Чоловічий манікюр", only: "450", time: "1 год" },
    ],
  },
  {
    id: "pedykyur", tab: "Педикюр", title: "Комплекс педикюру від 1000 грн",
    lead: { name: "Зняття, педикюр, покриття", prices: [{ value: "1000", note: "грн, Master" }, { value: "1100", note: "грн, Top-master" }], time: "2 год" },
    rows: [
      { name: "Педикюр комбі, апаратний", master: "650", top: "700", time: "1 год 30 хв" },
      { name: "Чоловічий педикюр", only: "700", time: "2 год" },
    ],
  },
  {
    id: "viyi", tab: "Вії", title: "Ламінування вій за 1000 грн",
    lead: { name: "Ламінування вій", prices: [{ value: "1000", note: "грн" }], time: "Master, 1 год 30 хв\nTop-master, 1 год" },
    rows: [{ name: "Фарбування вій", only: "150", time: "30 хв" }],
  },
  {
    id: "brovy", tab: "Брови", title: "Корекція брів із фарбуванням за 600 грн",
    lead: { name: "Корекція з фарбуванням", prices: [{ value: "600", note: "грн, Top-master" }], time: "40 хв" },
    rows: [
      { name: "Корекція", only: "150", level: TOP, time: "20 хв" },
      { name: "Фарбування", only: "400", level: TOP, time: "30 хв" },
      { name: "Довготривала укладка", only: "1000", level: TOP, time: "1 год" },
      { name: "Депіляція верхньої губи", only: "100", level: TOP, time: "10 хв" },
    ],
  },
  {
    id: "makiyazh", tab: "Макіяж", title: "Макіяж від 1000 грн",
    lead: { name: "Макіяж", prices: [{ value: "1000", from: true, note: "грн" }], time: "1 год 15 хв" },
    ask: "Точну вартість уточни телефоном.",
  },
];
