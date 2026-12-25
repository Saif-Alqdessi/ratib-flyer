/* ─── "أراضي المدينة الجديدة" template — option lists and value helpers ─────
   The visual spec is `Sazlibosna_7010m_InvestPark.pdf` (6 pages, 768×1024).
─────────────────────────────────────────────────────────────────────────────── */

export const PHASES = ['الأولى', 'الثانية', 'الثالثة'];

export const LAND_SIDES = ['يمين القناة', 'يسار القناة'];

export const TAPU_OPTIONS = ['منفصل', 'مستقل'];

/* View can be several at once. `value` is the form chip, `display` is how it
   reads on the page. The page always lists them in this order, whatever order
   they were ticked in. */
export const VIEW_OPTIONS = [
  { value: 'قناة',   display: 'القناة' },
  { value: 'مارينا', display: 'المارينا' },
  { value: 'جسر',    display: 'الجسر' },
];

export const TOKI_OPTIONS = ['قريبة من مشروع توكي', 'ملاصقة لمشروع توكي'];

export const DISTRICTS = ['أرناؤوط كوي', 'باشاك شهير'];

/* Latin name (page header/footer) → Arabic name (المحلة card). Picking one in
   the form fills both; the Arabic stays editable. */
export const NEIGHBORHOODS = [
  { latin: 'Sazlıbosna', ar: 'سازلي بوسنا' },
  { latin: 'Hacımaşlı',  ar: 'حاجي ماشلي' },
  { latin: 'Şamlar',     ar: 'شاملار' },
  { latin: 'Dursunköy',  ar: 'دورسون كوي' },
  { latin: 'Haraççı',    ar: 'هاراتشي' },
  { latin: 'Çilingir',   ar: 'تشيلينغير' },
  { latin: 'Hadımköy',   ar: 'هاديم كوي' },
  { latin: 'Yeniköy',    ar: 'يني كوي' },
  { latin: 'Baklalı',    ar: 'باكلالي' },
  { latin: 'Boyalık',    ar: 'بويالك' },
  { latin: 'Kayabaşı',   ar: 'كايا باشي' },
  { latin: 'Tayakadın',  ar: 'طيا قادين' },
  { latin: 'Yassıören',  ar: 'ياسي أورين' },
  { latin: 'Şahintepe',  ar: 'شاهين تبه' },
];

/* Images that are part of the template, not of the plot: same on every flyer. */
const base = import.meta.env.BASE_URL;
export const FIXED_IMAGES = {
  aerial:    `${base}newcity/aerial.jpg`,
  canalMap:  `${base}newcity/canal-phases.jpg`,
  yenisehir: `${base}newcity/yenisehir-map.jpg`,
};

export const LOGOS = {
  investPark: `${base}newcity/investpark-gold.png`,
  ratib:      `${base}newcity/ratib-trim.png`,
};

/* ─── value helpers ─── */

/** Page 6 (contact + logos) exists only when branding is on. */
export const pageCount = (data) => (data.includeLogo ? 6 : 5);

/** Leading number in a free-text field: "45", "%45", "45 %" → 45. */
export const parseNumber = (v) => parseFloat(String(v ?? '').replace(/[^0-9.]/g, '')) || 0;

/** Turkish-style grouping, as the brochure prints it: 7010 → "7.010". */
export const groupThousands = (n) =>
  String(Math.trunc(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Net plot after the municipal deduction. Rounded down, so the brochure never
    claims more land than the plot holds (7010 × 0.55 = 3855.5 → 3.855). */
export const netArea = (landArea, deduction) =>
  Math.floor(parseNumber(landArea) * (1 - parseNumber(deduction) / 100));

/** Header/footer place name: Turkish upper-casing keeps ı/i distinct
    (Sazlıbosna → SAZLIBOSNA, Hacımaşlı → HACIMAŞLI). */
export const placeLabel = (latin) => String(latin || '').toLocaleUpperCase('tr-TR');

export const viewsDisplay = (views = []) => {
  const picked = VIEW_OPTIONS.filter((o) => views.includes(o.value)).map((o) => o.display);
  return picked.length ? picked.join('، ') : '—';
};

/** Suggested filename for "Save as PDF": Sazlibosna_7010m_InvestPark. */
export const pdfTitle = (data) => {
  const ascii = String(data.neighborhoodLatin || 'Land')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i').replace(/İ/g, 'I').replace(/[^A-Za-z0-9]/g, '');
  const cap = ascii.charAt(0).toUpperCase() + ascii.slice(1).toLowerCase();
  return `${cap || 'Land'}_${Math.trunc(parseNumber(data.landArea))}m_InvestPark`;
};
