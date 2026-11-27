export interface Timepiece {
  id: string;
  reference: string;
  name: string;
  collection: "Турбийон" | "Хронограф" | "Хронометр";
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
