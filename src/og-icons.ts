// Ikone za slike postova (viewBox 100×100). U postu: `icon: kuca` u frontmatteru.
const INK = '#1f1c18', BLUE = '#2f6fb3', LBLUE = '#5aa0c8', YEL = '#e8c547', ORA = '#e8833a', RED = '#c93c1a';
const grad = `<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${BLUE}"/><stop offset=".2" stop-color="${LBLUE}"/><stop offset=".4" stop-color="${YEL}"/><stop offset=".6" stop-color="${ORA}"/><stop offset=".78" stop-color="${RED}"/><stop offset="1" stop-color="${RED}"/></linearGradient></defs>`;
const wave = (x: number, y: number, c: string, dir = 1) =>
  `<path d="M${x} ${y} q${6 * dir} 6 0 12 q${-6 * dir} 6 0 12" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;

export const ICONS = {
  // termometar: plava kuglica, tekućina prema crvenom
  termometar: `${grad}<rect x="37.5" y="4.7" width="25" height="78" rx="12.5" fill="url(#g)"/><circle cx="50" cy="78" r="18.8" fill="${BLUE}"/>`,
  // kuća: toplo unutra, hladni valovi vani
  kuca: `<path d="M24 54 L50 30 L76 54 L76 90 L24 90 Z" fill="${RED}"/><path d="M20 56 L50 28 L80 56" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="43" y="68" width="14" height="22" fill="#f7f4ee"/>${wave(87, 52, BLUE)}${wave(95, 46, LBLUE)}${wave(13, 52, BLUE, -1)}${wave(5, 46, LBLUE, -1)}`,
  // toplinska pumpa: ciklus, toplo gore, hladno dolje
  ciklus: `<path d="M14 54 A36 36 0 0 1 76 30" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/><polygon points="70,18 90,36 66,42" fill="${RED}"/><path d="M86 50 A36 36 0 0 1 24 74" fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/><polygon points="30,86 10,68 34,62" fill="${BLUE}"/><circle cx="50" cy="52" r="7" fill="${INK}"/>`,
  // radijator: članci i val topline
  radijator: `${wave(28, 8, ORA)}${wave(50, 4, RED)}${wave(72, 8, ORA)}<rect x="16" y="46" width="16" height="44" rx="5" fill="none" stroke="${INK}" stroke-width="4"/><rect x="42" y="46" width="16" height="44" rx="5" fill="none" stroke="${INK}" stroke-width="4"/><rect x="68" y="46" width="16" height="44" rx="5" fill="none" stroke="${INK}" stroke-width="4"/><line x1="8" y1="84" x2="92" y2="84" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // ΔT: hladna i topla polovica
  deltat: `<path d="M50 10 A40 40 0 0 0 50 90 Z" fill="${BLUE}"/><path d="M50 10 A40 40 0 0 1 50 90 Z" fill="${RED}"/><path d="M50 32 L64 64 L36 64 Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`,
  // toplinski tok kroz zid: toplo lijevo, hladno desno
  zid: `<rect x="42" y="10" width="16" height="80" fill="none" stroke="${INK}" stroke-width="4"/><line x1="42" y1="30" x2="58" y2="18" stroke="${INK}" stroke-width="3"/><line x1="42" y1="50" x2="58" y2="38" stroke="${INK}" stroke-width="3"/><line x1="42" y1="70" x2="58" y2="58" stroke="${INK}" stroke-width="3"/><line x1="42" y1="88" x2="58" y2="78" stroke="${INK}" stroke-width="3"/><line x1="6" y1="50" x2="34" y2="50" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><line x1="66" y1="50" x2="84" y2="50" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/><polygon points="82,42 96,50 82,58" fill="${BLUE}"/>`,
  // spremnik: uslojena voda (toplo gore, hladno dolje), ulaz dolje i izlaz gore
  spremnik: `${grad}<rect x="30" y="8" width="40" height="84" rx="14" fill="url(#g)"/><rect x="30" y="8" width="40" height="84" rx="14" fill="none" stroke="${INK}" stroke-width="4"/><line x1="70" y1="22" x2="90" y2="22" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><line x1="10" y1="78" x2="30" y2="78" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/><line x1="40" y1="40" x2="60" y2="40" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 4" opacity=".8"/><line x1="40" y1="58" x2="60" y2="58" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 4" opacity=".8"/>`,
  // masa: kuća kao baterija, toplina složena u konstrukciji, polako izlazi van
  masa: `<path d="M14 50 L50 18 L86 50" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="25" y="44" width="50" height="48" rx="3" fill="none" stroke="${INK}" stroke-width="5"/><rect x="33" y="78" width="34" height="8" rx="1.5" fill="${RED}"/><rect x="33" y="66" width="34" height="8" rx="1.5" fill="${RED}"/><rect x="33" y="54" width="34" height="8" rx="1.5" fill="${ORA}"/>${wave(91, 60, LBLUE)}`,
  // presjek: učin pumpe raste s toplinom, potreba kuće raste s hladnoćom; kružić je bivalentna točka
  presjek: `<path d="M12 10 L12 88 L92 88" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><line x1="24" y1="22" x2="88" y2="74" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/><line x1="24" y1="68" x2="88" y2="24" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><circle cx="54" cy="47" r="11" fill="#f7f4ee" stroke="${INK}" stroke-width="5"/>`,
  // takt: pali-gasi; crveno gore = pumpa radi, plavo dolje = stoji
  takt: `<path d="M27 76 V26 M47 26 V76 M67 76 V26 M87 26 V76" stroke="${INK}" stroke-width="4"/><g fill="none" stroke-width="11" stroke-linecap="round"><path d="M8 76 H27 M47 76 H67 M87 76 H94" stroke="${BLUE}"/><path d="M27 26 H47 M67 26 H87" stroke="${RED}"/></g>`,
} as const;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as [IconName, ...IconName[]];

export const iconDataUri = (name: IconName) =>
  'data:image/svg+xml;base64,' +
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">${ICONS[name]}</svg>`).toString('base64');
