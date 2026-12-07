// All facts come from veon/client.json (W-F001, W-F002, W-F004, company.contacts, company.products_services).
// Nothing here is invented: no prices, ratings, years or patient counts.

export interface Phone { label: string; tel: string; }
export interface Branch {
  id: string;
  city: string;
  cityShort: string;
  locality: string;
  address: string;
  street: string;
  hours: { days: string; time: string }[];
  main: Phone;
  more: Phone[];
  geo: { lat: number; lng: number };
  /** schema.org openingHoursSpecification */
  spec: { days: string[]; opens: string; closes: string }[];
}

export const NAME = "Центр практичної стоматології";

export const branches: Branch[] = [
  {
    id: "frankivsk",
    city: "Івано-Франківськ",
    cityShort: "Франківськ",
    locality: "Івано-Франківськ",
    address: "м. Івано-Франківськ, вул. Академіка Сахарова, 25а",
    street: "вул. Академіка Сахарова, 25а",
    hours: [
      { days: "Пн–Пт", time: "9:00–18:00" },
      { days: "Сб", time: "9:00–14:00" },
      { days: "Нд", time: "вихідний" },
    ],
    main: { label: "068 352-00-04", tel: "+380683520004" },
    more: [
      { label: "099 252-00-04", tel: "+380992520004" },
      { label: "034 252-00-04", tel: "+380342520004" },
    ],
    geo: { lat: 48.913771, lng: 24.713722 },
    spec: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
      { days: ["Saturday"], opens: "09:00", closes: "14:00" },
    ],
  },
  {
    id: "mizhhiria",
    city: "Міжгір'я",
    cityShort: "Міжгір'я",
    locality: "смт Міжгір'я",
    address: "смт Міжгір'я, вул. Шевченка, 71",
    street: "вул. Шевченка, 71",
    hours: [
      { days: "Пн–Пт", time: "8:30–17:00" },
      { days: "Сб", time: "9:00–14:00" },
      { days: "Нд", time: "вихідний" },
    ],
    main: { label: "099 786-27-55", tel: "+380997862755" },
    more: [
      { label: "068 540-84-57", tel: "+380685408457" },
      { label: "031 462-14-26", tel: "+380314621426" },
    ],
    geo: { lat: 48.522107, lng: 23.502109 },
    spec: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:00" },
      { days: ["Saturday"], opens: "09:00", closes: "14:00" },
    ],
  },
];

export const channels = {
  viber: "viber://add?number=380683520004",
  telegram: "https://t.me/dentalcenter_if",
  messenger: "https://m.me/dentalcenter.if",
  instagram: "https://www.instagram.com/dental_center.if/",
  facebook: "https://www.facebook.com/dentalcenter.if",
};

export const mapUrl = (b: Branch) =>
  `https://www.google.com/maps/dir/?api=1&destination=${b.geo.lat},${b.geo.lng}`;

export interface Doctor {
  id: string;
  name: string;
  role: string;
  note?: string;
  img: string;
  specialty: string;
}

export const doctors: Doctor[] = [
  { id: "hnida-andrii", name: "Гніда Андрій Богданович", role: "Головний лікар, пародонтолог, ортопед", note: "Член Української академії пародонтології", img: "p-hnida-andrii", specialty: "Periodontics" },
  { id: "hnida-oksana", name: "Гніда Оксана Сергіївна", role: "Дитячий стоматолог", note: "Очолює івано-франківське відділення Української академії дитячої стоматології", img: "p-hnida-oksana", specialty: "Pediatric" },
  { id: "havinskyi-oleh", name: "Гавінський Олег Олегович", role: "Терапевт, ендодонтист", img: "p-havinskyi-oleh", specialty: "Dentistry" },
  { id: "hnida-yuliana", name: "Гніда Юліана Богданівна", role: "Ортодонт", note: "12 років досвіду", img: "p-hnida-yuliana", specialty: "Orthodontics" },
  { id: "melnyk-yaroslav", name: "Мельник Ярослав Володимирович", role: "Ортопед", note: "Акредитований лектор Olident", img: "p-melnyk-yaroslav", specialty: "Prosthodontics" },
  { id: "hnida-bohdan", name: "Гніда Богдан Юліанович", role: "Хірург-імплантолог", img: "p-hnida-bohdan", specialty: "Surgery" },
];

export interface Direction {
  id: string;
  title: string;
  services: string[];
  doctor?: string; // Doctor.id
}

export const directions: Direction[] = [
  { id: "terapiia", title: "Терапія та ендодонтія", doctor: "havinskyi-oleh",
    services: ["Лікування карієсу, естетичні реставрації", "Лікування каналів: первинна і повторна ендодонтія", "Видалення штифтів і вкладок, білдап", "Керамічні вкладки"] },
  { id: "implantatsiia", title: "Хірургія та імплантація", doctor: "hnida-bohdan",
    services: ["Імпланти Straumann Roxolid (Швейцарія), MegaGen, Osstem (Корея)", "All-on-4 і All-on-6", "Видалення зубів, зокрема зубів мудрості", "Апікальна хірургія, синус-ліфтинг"] },
  { id: "ortopediia", title: "Ортопедія", doctor: "melnyk-yaroslav",
    services: ["Металокерамічні та безметалеві коронки", "Вініри, wax up", "Коронки на імплантах MegaGen і Straumann"] },
  { id: "ortodontiia", title: "Ортодонтія", doctor: "hnida-yuliana",
    services: ["Металеві, естетичні та самолігуючі брекети", "Елайнери", "Ретейнери і ретенційні капи", "Ортодонтичні мікроімпланти, апарат MCE"] },
  { id: "dytiacha", title: "Дитяча стоматологія", doctor: "hnida-oksana",
    services: ["Психоемоційна підготовка до лікування", "Лікування і пломбування молочних зубів", "Коронки на молочні зуби", "Пластика вуздечки, вирівнювання прикусу"] },
  { id: "parodontolohiia", title: "Пародонтологія", doctor: "hnida-andrii",
    services: ["Пародонтологічна карта", "Лікування пародонтиту легкого, середнього і важкого ступеня"] },
  { id: "hihiiena", title: "Гігієна та естетика",
    services: ["Професійна гігієна, косметичне чищення", "Відбілювання: професійне, домашні капи, внутрішнє", "Герметизація фісур, фторування", "Відновлення емалі Icon"] },
  { id: "narkoz", title: "Лікування під наркозом",
    services: ["Для дітей до 18 років і для дорослих", "З медичним супроводом", "Наркоз севораном"] },
];

export const equipment = [
  { name: "ORTHOPHOS XG", what: "рентген-апарат Sirona / Dentsply" },
  { name: "XIOS XG Supreme", what: "радіовізіограф Sirona / Dentsply" },
  { name: "Carl Zeiss і SmartOptic", what: "дентальні стереомікроскопи, а також бінокуляри" },
  { name: "Woodpecker UltraSurgery", what: "ультразвуковий хірургічний апарат для імплантології та хірургії" },
  { name: "Master Flux Plus", what: "апарат для седації, tecno-gaz, Італія" },
];

export const FUTURE = "Розділ у розробці";
