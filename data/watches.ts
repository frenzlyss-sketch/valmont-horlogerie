export type Lang = "ru" | "en";

export interface Timepiece {
  id: string;
  reference: string;
  name: string;
  collection: string;
  caliber: string;
  material: string;
  diameter: string;
  thickness: string;
  powerReserve: string;
  frequency: string;
  components: number;
  jewels: number;
  edition: string;
  priceRub: string;
  priceChf: string;
  dialDescription: string;
  summary: string;
  image: string;
  casebackImage: string;
  aspectClass: string;
}

export const TIMEPIECES: Timepiece[] = [
  {
    id: "tourbillon-souverain",
    reference: "VF-401.09",
    name: "Tourbillon Souverain Platine",
    collection: "Турбийон",
    caliber: "Калибр VF-09 (ручной завод)",
    material: "Платина 950",
    diameter: "39.5 мм",
    thickness: "9.4 мм",
    powerReserve: "72 часа",
    frequency: "28 800 пк/ч (4 Гц)",
    components: 314,
    jewels: 38,
    edition: "12 экземпляров в год",
    priceRub: "11 400 000 ₽",
    priceChf: "CHF 114 000",
    dialDescription:
      "Массив серебра 925, ручное гильоширование, стрелки из термически вороненой стали при 290 °C",
    summary:
      "Флагман мануфактуры из Флерье. Минутный парящий турбийон без верхнего моста сбалансирован кареткой из титана массой 0,29 грамма и двойной спиралью Бреге.",
    image: "/images/watch-souverain.webp",
    casebackImage: "/images/macro-caliber.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "tourbillon-bleu-de-prusse",
    reference: "VF-712.04",
    name: "Tourbillon Bleu de Prusse",
    collection: "Турбийон",
    caliber: "Калибр VF-11 (ручной завод)",
    material: "Белое золото 18К",
    diameter: "41.0 мм",
    thickness: "10.2 мм",
    powerReserve: "80 часов",
    frequency: "21 600 пк/ч (3 Гц)",
    components: 342,
    jewels: 41,
    edition: "8 экземпляров в год",
    priceRub: "13 800 000 ₽",
    priceChf: "CHF 138 000",
    dialDescription:
      "Берлинская лазурь с трехзонным гильоше Clous de Paris и секторным индикатором запаса хода",
    summary:
      "Выполненный вручную циферблат цвета прусского индиго обрамлен рифленым безелем. Сквозь апертуру на 6 часах открывается полированная золотая каретка турбийона.",
    image: "/images/watch-celeste.webp",
    casebackImage: "/images/caseback-celeste.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "chronographe-rattrapante",
    reference: "VF-615.03",
    name: "Chronographe Rattrapante",
    collection: "Хронограф",
    caliber: "Калибр VF-14 (двойной сплит)",
    material: "Титан Grade 5",
    diameter: "40.5 мм",
    thickness: "11.1 мм",
    powerReserve: "65 часов",
    frequency: "36 000 пк/ч (5 Гц)",
    components: 386,
    jewels: 44,
    edition: "15 экземпляров в год",
    priceRub: "8 900 000 ₽",
    priceChf: "CHF 89 000",
    dialDescription:
      "Двухсекционный грифельно-серый циферблат с накладными индексами и сплит-стрелкой из вороненой стали",
    summary:
      "Высокочастотный сплит-хронограф с двумя колонными колесами из закаленной стали и горизонтальной муфтой, позволяющий фиксировать два параллельных интервала времени.",
    image: "/images/watch-rattrapante.webp",
    casebackImage: "/images/caseback-rattrapante.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "chronometre-atelier-1894",
    reference: "VF-189.01",
    name: "Chronomètre Souverain 1894",
    collection: "Хронометр",
    caliber: "Калибр VF-02 (открытая архитектура)",
    material: "Розовое золото 5N",
    diameter: "42.0 мм",
    thickness: "9.8 мм",
    powerReserve: "96 часов",
    frequency: "18 000 пк/ч (2,5 Гц)",
    components: 268,
    jewels: 31,
    edition: "6 экземпляров (Архивная серия)",
    priceRub: "9 600 000 ₽",
    priceChf: "CHF 96 000",
    dialDescription:
      "Необработанный нейзильбер с гравировкой от руки, золотыми шатонами и открытыми заводными барабанами",
    summary:
      "Оммаж обсерваторным карманным хронометрам Valmont конца XIX века. Два последовательных барабана обеспечивают изохронную амплитуду на протяжении четырех суток.",
    image: "/images/watch-heritage.webp",
    casebackImage: "/images/macro-guilloche.webp",
    aspectClass: "aspect-[4/3]",
  },
];

export const TIMEPIECES_EN: Timepiece[] = [
  {
    id: "tourbillon-souverain",
    reference: "VF-401.09",
    name: "Tourbillon Souverain Platine",
    collection: "Tourbillon",
    caliber: "Calibre VF-09 (Manual Wind)",
    material: "Platinum 950",
    diameter: "39.5 mm",
    thickness: "9.4 mm",
    powerReserve: "72 hours",
    frequency: "28,800 vph (4 Hz)",
    components: 314,
    jewels: 38,
    edition: "12 pieces per year",
    priceRub: "CHF 114,000",
    priceChf: "$128,500",
    dialDescription:
      "Solid 925 silver dial, hand-turned guilloche, flame-blued steel hands tempered at 290 °C",
    summary:
      "The flagship of our Fleurier manufacture. Its one-minute flying tourbillon without an upper bridge is balanced by a 0.29-gram titanium cage and a double Breguet overcoil.",
    image: "/images/watch-souverain.webp",
    casebackImage: "/images/macro-caliber.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "tourbillon-bleu-de-prusse",
    reference: "VF-712.04",
    name: "Tourbillon Bleu de Prusse",
    collection: "Tourbillon",
    caliber: "Calibre VF-11 (Manual Wind)",
    material: "18K White Gold",
    diameter: "41.0 mm",
    thickness: "10.2 mm",
    powerReserve: "80 hours",
    frequency: "21,600 vph (3 Hz)",
    components: 342,
    jewels: 41,
    edition: "8 pieces per year",
    priceRub: "CHF 138,000",
    priceChf: "$155,000",
    dialDescription:
      "Prussian indigo lacquer over three-zone Clous de Paris guilloche with a sector power-reserve arc",
    summary:
      "A hand-finished Prussian indigo dial framed by a fluted bezel. Through the six o'clock aperture, a mirror-polished gold tourbillon carriage completes one revolution every sixty seconds.",
    image: "/images/watch-celeste.webp",
    casebackImage: "/images/caseback-celeste.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "chronographe-rattrapante",
    reference: "VF-615.03",
    name: "Chronographe Rattrapante",
    collection: "Chronograph",
    caliber: "Calibre VF-14 (Split-Seconds)",
    material: "Grade 5 Titanium",
    diameter: "40.5 mm",
    thickness: "11.1 mm",
    powerReserve: "65 hours",
    frequency: "36,000 vph (5 Hz)",
    components: 386,
    jewels: 44,
    edition: "15 pieces per year",
    priceRub: "CHF 89,000",
    priceChf: "$100,200",
    dialDescription:
      "Two-tier slate grey dial with applied indices and dual flame-blued rattrapante hands",
    summary:
      "High-frequency split-seconds chronograph fitted with twin hardened-steel column wheels and a horizontal clutch to capture simultaneous elapsed intervals with zero stutter.",
    image: "/images/watch-rattrapante.webp",
    casebackImage: "/images/caseback-rattrapante.webp",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "chronometre-atelier-1894",
    reference: "VF-189.01",
    name: "Chronomètre Souverain 1894",
    collection: "Chronometer",
    caliber: "Calibre VF-02 (Openworked)",
    material: "5N Rose Gold",
    diameter: "42.0 mm",
    thickness: "9.8 mm",
    powerReserve: "96 hours",
    frequency: "18,000 vph (2.5 Hz)",
    components: 268,
    jewels: 31,
    edition: "6 pieces (Archive Series)",
    priceRub: "CHF 96,000",
    priceChf: "$108,000",
    dialDescription:
      "Untreated German silver with hand engraving, solid gold chatons, and twin exposed mainspring barrels",
    summary:
      "An homage to late-19th-century Valmont observatory pocket chronometers. Twin series-coupled barrels deliver constant-force amplitude across four full days.",
    image: "/images/watch-heritage.webp",
    casebackImage: "/images/macro-guilloche.webp",
    aspectClass: "aspect-[4/3]",
  },
];

export interface CraftStage {
  number: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  description: string;
  image: string;
  alt: string;
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    number: "01",
    title: "Двойная сборка каждого калибра",
    subtitle: "Мастерская регулировки, Флерье",
    metricLabel: "Цикл создания",
    metricValue: "9 месяцев",
    description:
      "Каждый механизм собирается дважды. После первой черновой сборки и пятипозиционного тестирования на точность калибр полностью разбирается, каждая деталь очищается и получает финальную ручную отделку, после чего собирается окончательно одним мастером.",
    image: "/images/craft-atelier.webp",
    alt: "Мастер-часовщик Valmont & Fils за верстаком с микродеталями калибра",
  },
  {
    number: "02",
    title: "Полировка фасок деревом горечавки",
    subtitle: "Ручное англажирование под 10-кратной лупой",
    metricLabel: "Угол фаски",
    metricValue: "45° зеркало",
    description:
      "Внутренние углы мостов из необработанного нейзильбера невозможно обработать на станке с ЧПУ. Мастера снимают фаску напильником и доводят ее до черного зеркального блеска стеблями альпийской горечавки с алмазной пастой.",
    image: "/images/macro-tourbillon.webp",
    alt: "Макросъемка ручной обработки каретки турбийона и гильоше",
  },
  {
    number: "03",
    title: "Огневое воронение при 290 °C",
    subtitle: "Традиционная термическая закалка стали",
    metricLabel: "Температура пламени",
    metricValue: "290 °C",
    description:
      "Стрелки и винты крепления мостов укладываются на латунную стружку над открытым пламенем. В точную долю секунды, когда оксидная пленка приобретает оттенок василькового сапфира, сталь охлаждают, сохраняя глубину цвета на столетия.",
    image: "/images/macro-caliber.webp",
    alt: "Термически вороненые винты, гравированный мост баланса и рубиновые камни",
  },
];

export const CRAFT_STAGES_EN: CraftStage[] = [
  {
    number: "01",
    title: "Double Assembly of Every Calibre",
    subtitle: "Regulation Workshop, Fleurier",
    metricLabel: "Creation cycle",
    metricValue: "9 months",
    description:
      "Every movement is built twice from the bare mainplate up. After an initial trial assembly and five-position timing certification, the entire calibre is stripped down, hand-dressed, ultrasonically cleaned, and assembled once more by a single master watchmaker.",
    image: "/images/craft-atelier.webp",
    alt: "Master watchmaker at the Valmont & Fils bench inspecting micro-components",
  },
  {
    number: "02",
    title: "Gentian-Wood Bevel Polishing",
    subtitle: "Hand anglage under 10x loupe",
    metricLabel: "Bevel angle",
    metricValue: "45° mirror",
    description:
      "Sharp interior angles inside untreated German-silver bridges defy CNC milling. Our anglage artisans file each corner by hand and burnish it to a black mirror sheen using Alpine gentian wood stalks charged with diamond paste.",
    image: "/images/macro-tourbillon.webp",
    alt: "Macro detail of hand-beveled tourbillon bridge and guilloche dial",
  },
  {
    number: "03",
    title: "Flame Bluing at 290 °C",
    subtitle: "Traditional open-flame steel tempering",
    metricLabel: "Tempering heat",
    metricValue: "290 °C",
    description:
      "Hands and bridge screws are arranged on brass filings over an open flame. At the exact split-second the oxide layer blooms into cornflower sapphire blue, the steel is quenched to lock in its hue for centuries.",
    image: "/images/macro-caliber.webp",
    alt: "Flame-blued bridge screws, engraved balance cock, and gold chatons",
  },
];

export interface SalonBoutique {
  city: string;
  country: string;
  address: string;
  hours: string;
  phone: string;
}

export const SALONS: SalonBoutique[] = [
  {
    city: "Флерье (Мануфактура)",
    country: "Швейцария",
    address: "Rue du Temple 14, 2114 Fleurier",
    hours: "По предварительной записи, Пн-Пт",
    phone: "+41 32 861 44 00",
  },
  {
    city: "Женева (Салон Рон)",
    country: "Швейцария",
    address: "Rue du Rhône 42, 1204 Genève",
    hours: "Пн-Сб, 10:00 - 18:30",
    phone: "+41 22 310 92 10",
  },
  {
    city: "Дубай (DIFC Private Lounge)",
    country: "ОАЭ",
    address: "Gate Village Building 4, Level 2",
    hours: "Ежедневно, 11:00 - 21:00",
    phone: "+971 4 388 19 40",
  },
];

export const SALONS_EN: SalonBoutique[] = [
  {
    city: "Fleurier (The Manufacture)",
    country: "Switzerland",
    address: "Rue du Temple 14, 2114 Fleurier",
    hours: "By Private Appointment, Mon-Fri",
    phone: "+41 32 861 44 00",
  },
  {
    city: "Geneva (Salon du Rhône)",
    country: "Switzerland",
    address: "Rue du Rhône 42, 1204 Genève",
    hours: "Mon-Sat, 10:00 AM - 6:30 PM",
    phone: "+41 22 310 92 10",
  },
  {
    city: "Dubai (DIFC Private Lounge)",
    country: "UAE",
    address: "Gate Village Building 4, Level 2",
    hours: "Daily, 11:00 AM - 9:00 PM",
    phone: "+971 4 388 19 40",
  },
];

export function getTimepieces(lang: Lang): Timepiece[] {
  return lang === "en" ? TIMEPIECES_EN : TIMEPIECES;
}

export function getCraftStages(lang: Lang): CraftStage[] {
  return lang === "en" ? CRAFT_STAGES_EN : CRAFT_STAGES;
}

export function getSalons(lang: Lang): SalonBoutique[] {
  return lang === "en" ? SALONS_EN : SALONS;
}
