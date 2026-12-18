// Facts of KYB Architects: veon/client.json (ids in comments). Nothing here is invented.

export const contacts = {
  phoneHref: "tel:+380443844000",
  phone: "+380 44 38 44 000",
  email: "info@kybarchitects.com",
  hrEmail: "hr@kybarchitects.com",
  address: "01001, Київ, вул. Трьохсвятительська, 5/1а",
  mapHref: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B8%D1%97%D0%B2%2C%20%D0%B2%D1%83%D0%BB.%20%D0%A2%D1%80%D1%8C%D0%BE%D1%85%D1%81%D0%B2%D1%8F%D1%82%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B0%2C%205%2F1%D0%B0",
  instagram: "https://www.instagram.com/kyb.architects/",
  facebook: "https://www.facebook.com/KYBArchitects/",
}; // B-017, socials

export const SOON = "Розділ у розробці";

export interface Project {
  slug: string;
  name: string;
  kind: string;
  place: string;
  when: string; // year or status
  area?: number; // m², B-021
  cover?: string; // file stem in public/img (cover-<slug>)
  note?: string;
}

// B-021, sorted by area (descending). ILE ETOILE has no area on the client's site.
export const projects: Project[] = [
  { slug: "dibrova-park", name: "DIBROVA PARK", kind: "Житловий комплекс з власним парком", place: "Київ", when: "будується", area: 405000, cover: "dibrova-park" },
  { slug: "great", name: "Great", kind: "Житловий комплекс з видом на Дніпро", place: "Київ", when: "будується", area: 390000, cover: "great" },
  { slug: "sloboda", name: "SLOBODA", kind: "Концепція відновлення міст", place: "Україна", when: "2022", area: 305000, cover: "sloboda" },
  { slug: "tashkent-city", name: "Tashkent City", kind: "Житловий комплекс у діловому центрі", place: "Ташкент", when: "2018", area: 270000, cover: "tashkent-city" },
  { slug: "a8", name: "А8", kind: "Житловий комплекс", place: "Київ", when: "2019", area: 96000, cover: "a8" },
  { slug: "trio", name: "TRIO", kind: "Багатофункціональний житловий комплекс, 576 квартир", place: "Київ", when: "будується", area: 54105, cover: "trio" },
  { slug: "fort", name: "Fort", kind: "Житловий комплекс", place: "Київ", when: "2021", area: 23000, cover: "fort" },
  { slug: "skyriver", name: "SKYRIVER 2.0", kind: "Заміський клубний комплекс, апартаменти", place: "Київ", when: "2018", area: 20000, cover: "skyriver" },
  { slug: "venice", name: "Venice", kind: "Багатофункціональний комплекс", place: "Київ", when: "2021", area: 19963, cover: "venice" },
  { slug: "slice", name: "SLICE", kind: "Багатофункціональний комплекс", place: "Київ", when: "2021", area: 17500, cover: "slice" },
  { slug: "net", name: "NET", kind: "Багатофункціональний комплекс", place: "Київ", when: "2021", area: 16300, cover: "net" },
  { slug: "lake-hub", name: "LAKE HUB", kind: "Бізнес-центр", place: "Київ", when: "2020", area: 6900, cover: "lake-hub" },
  { slug: "riyana-club", name: "RIYANA CLUB", kind: "Апарт-готель, яхт-клуб на березі Дніпра", place: "Київська область", when: "2023", area: 5000 },
  { slug: "box-house", name: "BOX HOUSE", kind: "Житловий комплекс", place: "Київ", when: "2021", area: 4800, cover: "box-house" },
  { slug: "brussel", name: "BRUSSEL", kind: "Житловий комплекс", place: "Київ", when: "2021", area: 4430, cover: "brussel" },
  { slug: "fusion", name: "FUSION", kind: "Клубний будинок", place: "Київ", when: "2022", area: 2950, cover: "fusion" },
  { slug: "inventor-landscape", name: "INVENTOR LANDSCAPE", kind: "Благоустрій навчального закладу", place: "Київ", when: "реалізовано", area: 2500, cover: "inventor-landscape" },
  { slug: "inventor", name: "INVENTOR", kind: "Навчальний заклад (інтер'єр)", place: "Київ", when: "реалізовано", area: 2000, cover: "inventor" },
  { slug: "oselya", name: "OSELYA", kind: "Житловий будинок для переселенців", place: "Київ", when: "2022", area: 905, cover: "oselya" },
];

export const unsized: Project[] = [
  { slug: "ile-etoile", name: "ILE ETOILE", kind: "Курортний комплекс на штучних островах", place: "Сейшели", when: "" },
];

export const MAX_AREA = 405000;

/** 405000 -> "405 000" (narrow no-break space as the thousands separator). */
export const fmtArea = (n: number): string => n.toLocaleString("uk-UA").replace(/\s/g, " ");

// products_services, B-009
export const stages = [
  { name: "Концепція", note: "" },
  { name: "Проєкт та робоча документація", note: "" },
  { name: "Авторський нагляд", note: "" },
  { name: "Дизайн-проєкт інтер'єру", note: "у складі проєктів" },
  { name: "Благоустрій і ландшафт", note: "у складі проєктів" },
];

// B-009 directions; each with a real object from B-021 where the client's data ties one to it.
export const directions: Array<{ name: string; fact: string; project?: string }> = [
  { name: "Містобудівна концепція", fact: "Концепція відновлення міст", project: "sloboda" },
  { name: "Генеральне проєктування", fact: "Генпроєктувальник: концепція, проєкт, робоча документація, авторський нагляд", project: "trio" },
  { name: "Архітектурна концепція", fact: "Перша стадія повного циклу: далі проєкт, робоча документація і авторський нагляд." },
  { name: "Комерційний дизайн", fact: "Інтер'єр навчального закладу, реалізовано", project: "inventor" },
];

// B-020 (names of awards in English, as on the client's site)
// `link` marks the part of the title that points to the DIBROVA PARK row of the index.
export interface Award { org: string; title: string; link?: string; }
export const awards: Array<{ year: string; items: Award[] }> = [
  { year: "2019", items: [
    { org: "World Architecture Community", title: "Award for the project «Dibrova Park» in the category «32 cycle Project»", link: "Dibrova Park" },
    { org: "V Eastern Europe Real Estate Awards", title: "Nomination «Innovative architecture of the year»" },
    { org: "Award of the National Union of Architects of Ukraine", title: "«Space» award in the nomination «Residential buildings»" },
  ] },
  { year: "2020", items: [
    { org: "VIII All-Ukrainian Construction Award «IBUILD»", title: "Winner in the nomination «Original Architecture of the Year»" },
    { org: "International Residential Architecture Awards", title: "Nomination «Residential Architecture «Dibrova Park project»»", link: "Dibrova Park" },
    { org: "Confederation of Builders of Ukraine", title: "Нагорода за творчі проєкти" },
    { org: "Confederation of Builders of Ukraine", title: "Member of the Board of Directors" },
    { org: "Reliable and investment-attractive enterprises", title: "«Company of the Year»" },
    { org: "Design and Build Awards", title: "Prize in the nomination «Specialists in housing design»" },
  ] },
  { year: "2021", items: [
    { org: "Real Estate Market Awards", title: "Nomination «LCD Elite Class»" },
    { org: "International Interior Design Awards", title: "Nomination «Public Building Interior Built»" },
  ] },
  { year: "2022", items: [
    { org: "European Property Award", title: "Winner in the nomination «Hotel Architecture, Ukraine»" },
  ] },
];
