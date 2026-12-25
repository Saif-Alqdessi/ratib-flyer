import React from 'react';
import '@fontsource-variable/noto-sans-arabic/wght.css';
import { useNewCity } from '../../context/newCityStore';
import PannableMedia from '../PannableMedia';
import {
  FIXED_IMAGES, LOGOS,
  groupThousands, netArea, parseNumber, placeLabel, viewsDisplay,
} from './options';

/* ═══════════════════════════════════════════════════════════════════════════
   NewCityLayout — "أراضي المدينة الجديدة", 6 pages of 768×1024 px.

   Rebuilt from `Sazlibosna_7010m_InvestPark.pdf`; every coordinate below was
   measured off that file. Like PrintLayout, this one component is mounted twice
   (scaled preview + hidden print copy), so preview and PDF cannot diverge.

   Pages alternate cream / navy and share one frame: a thin outer rule, a gold
   inner rule, and a gold diamond top and bottom centre.
══════════════════════════════════════════════════════════════════════════════ */

export const PAGE_W = 768;
export const PAGE_H = 1024;

const C = {
  cream:     '#f4ebda',
  navy:      '#112a33',   // text on cream, logo box
  dark:      '#102b34',   // navy page ground
  cardNavy:  '#17333e',
  cardNavy2: '#16313c',
  cardInk:   '#142f39',
  gold:      '#c9ae80',
  goldLabel: '#bf9b58',
  goldWarm:  '#e4c68f',
  rowRule:   '#e3d4b5',
};

const AR  = "'Noto Sans Arabic Variable', 'Noto Sans Arabic', sans-serif";
/* The brochure sets Latin (place names, areas, phones) in a Verdana-family
   face, not in the Arabic font's Latin. */
const LAT = "'DejaVu Sans', Verdana, Geneva, sans-serif";

/* Map phase legend. Colours follow the phase outlines drawn on canal-phases.jpg. */
const PHASE_LEGEND = [
  { label: 'المرحلة الأولى',  color: '#ef5f6f' },
  { label: 'المرحلة الثانية', color: '#f5cc55' },
  { label: 'المرحلة الثالثة', color: '#45cf98' },
];

const PH_DARK  = 'text-[#8fa6ab] text-lg border-2 border-dashed border-[#2f505a] bg-[#132e38]';
const PH_CREAM = 'text-[#9a8d74] text-lg border-2 border-dashed border-[#d6c4a1] bg-[#efe3cb]';

/* ─── Page chrome ─────────────────────────────────────────────────────────── */

const Frame = ({ dark }) => {
  const goldDot = dark ? C.gold : '#a88a58';
  const diamond = (top) => (
    <div
      className="absolute"
      style={{
        left: '50%', top, width: 7, height: 7,
        background: goldDot,
        transform: 'translate(-50%, -50%) rotate(45deg)',
      }}
    />
  );
  return (
    <>
      <div
        className="absolute pointer-events-none"
        style={{ inset: 16, borderRadius: 22, border: `1.5px solid ${dark ? '#27454d' : '#a7aaa2'}` }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ inset: 22, borderRadius: 16, border: `1.5px solid ${dark ? 'rgba(201,174,128,0.7)' : '#bfa47a'}` }}
      />
      {diamond(22)}
      {diamond(PAGE_H - 22)}
    </>
  );
};

const Page = ({ dark = false, last = false, children }) => (
  <div
    className="relative overflow-hidden mx-auto"
    style={{
      width: PAGE_W,
      height: PAGE_H,
      background: dark ? C.dark : C.cream,
      color: dark ? C.cream : C.navy,
      pageBreakAfter: last ? 'auto' : 'always',
      breakAfter: last ? 'auto' : 'page',
    }}
  >
    <Frame dark={dark} />
    {children}
  </div>
);

const ruleColor = (dark) => (dark ? 'rgba(201,174,128,0.75)' : '#c9b48c');

/* In RTL the first child sits on the right: Arabic section label right, Latin
   place name left — as on every inner page of the brochure. */
const Header = ({ dark, label, place }) => (
  <>
    <div className="absolute flex items-center justify-between" style={{ top: 38, left: 52, right: 52, height: 36 }}>
      <span style={{ fontSize: 20, fontWeight: 500 }}>{label}</span>
      <span dir="ltr" style={{ fontFamily: LAT, fontSize: 15.5, fontWeight: 700, letterSpacing: '0.06em' }}>
        {place}
      </span>
    </div>
    <div className="absolute" style={{ top: 83, left: 52, right: 52, height: 1.5, background: ruleColor(dark) }} />
  </>
);

const Footer = ({ dark, place, n }) => (
  <>
    <div className="absolute" style={{ top: 966, left: 52, right: 52, height: 1.5, background: ruleColor(dark) }} />
    <div className="absolute flex items-center justify-between" style={{ top: 974, left: 52, right: 52, height: 24 }}>
      <span style={{ fontSize: 15, opacity: 0.85, marginTop: 6 }}>أراضي المدينة الجديدة</span>
      <span dir="ltr" style={{ fontFamily: LAT, fontSize: 15, fontWeight: 700, letterSpacing: '0.05em', whiteSpace: 'pre' }}>
        {`${place}  /  ${String(n).padStart(2, '0')}`}
      </span>
    </div>
  </>
);

/* Content box between header and footer. A definite height (top+bottom), so the
   flex media inside can only ever shrink into it, never push past it. */
const Body = ({ top = 100, bottom = 94, children, style }) => (
  <div className="absolute flex flex-col" style={{ top, bottom, left: 50, right: 50, ...style }}>
    {children}
  </div>
);

const Title = ({ children, size = 40, style }) => (
  <h2 className="shrink-0 text-right" style={{ fontSize: size, fontWeight: 700, lineHeight: 1.3, ...style }}>
    {children}
  </h2>
);

/* Image bound to this template's framing state. */
const Media = ({ k, ...rest }) => {
  const { data, updateImagePosition } = useNewCity();
  return (
    <PannableMedia
      pos={data.imagePositions?.[k]}
      onPositionChange={(p) => updateImagePosition(k, p)}
      {...rest}
    />
  );
};

const Latin = ({ children, size, weight = 400 }) => (
  <span dir="ltr" style={{ fontFamily: LAT, fontSize: size, fontWeight: weight }}>{children}</span>
);

const m2 = (n) => `${groupThousands(n)} m²`;

/* ─── Logos ───────────────────────────────────────────────────────────────── */

const InvestParkBox = ({ w, h, pad }) => (
  <div className="shrink-0 flex items-center justify-center" style={{ width: w, height: h, background: C.navy, borderRadius: 8, padding: pad }}>
    <img src={LOGOS.investPark} alt="Invest Park" className="max-w-full max-h-full object-contain" />
  </div>
);

const RatibBox = ({ w, h, pad }) => (
  <div className="shrink-0 flex items-center justify-center bg-white" style={{ width: w, height: h, padding: pad }}>
    <img src={LOGOS.ratib} alt="راتب القديسي" className="max-w-full max-h-full object-contain" />
  </div>
);

/* ─── Page 1 copy (fixed) ─────────────────────────────────────────────────── */

const REASONS = [
  ['التحول العمراني',
   'القرار الحكومي بتاريخ 10 نوفمبر 2026 فتح المجال لتحويل الأراضي الزراعية إلى أراضٍ سكنية وفق المخططات التنظيمية المعتمدة.'],
  ['نهضة عمرانية متسارعة',
   'بدأت الدولة بإنشاء 150 ألف وحدة سكنية، ومن المقرر تسليمها خلال عام واحد. وهذا يعكس تسارع التطوير العمراني في المنطقة.'],
  ['شبكة مواصلات استراتيجية',
   'مشروع ربط ضفتي القناة عبر 6 جسور رئيسية، إلى جانب طريق كوزي مرمرة ومطار إسطنبول الجديد، يعزز أهمية الموقع وسهولة الوصول.'],
  ['رؤية حكومية للمستقبل',
   'التصريحات الرسمية تؤكد أهمية القناة في تعزيز مكانة تركيا اللوجستية، مع استمرار تطوير المدينة الجديدة وإمكانية إنجازها قبل اكتمال القناة.'],
];

const CONTACTS = [
  { handle: 'ratibconsultant', phone: '+90 536 710 08 90', socials: 'Instagram · Facebook · LinkedIn · YouTube' },
  { handle: 'investpark',      phone: '+90 552 200 44 55', socials: 'Instagram · Facebook' },
];

/* ═══════════════════════════════════════════════════════════════════════════ */

const NewCityLayout = () => {
  const { data } = useNewCity();
  /* Branding toggle, like the classic tab's includeLogo: off drops the page-1
     logo bar and the whole contact page, leaving a 5-page unbranded brochure. */
  const branded = data.includeLogo;
  const place = placeLabel(data.neighborhoodLatin);
  const net = netArea(data.landArea, data.deductionPercentage);
  const deduction = parseNumber(data.deductionPercentage);

  /* page 3 table: [label, value, isLatin] */
  const zoningRows = [
    ['مساحة الأرض',       m2(parseNumber(data.landArea)), true],
    ['نسبة الاقتطاع',     `${deduction}%`, true],
    ['صافي مساحة الأرض',  m2(net), true],
    ['نوع الإعمار',       data.constructionType, false],
    ['نسبة الإعمار',      data.constructionRatio, /^[\d.,\s%]+$/.test(data.constructionRatio || '')],
    ['عدد الطوابق',       data.numberOfFloors, false],
  ];

  /* page 2 cards, in reading order (right → left, top → bottom) */
  const plotCards = [
    ['المدينة',      data.city],
    ['المنطقة',      data.district],
    ['المحلة',       data.neighborhood],
    ['المرحلة',      data.phase],
    ['مساحة الأرض',  <Latin key="a" size={25}>{m2(parseNumber(data.landArea))}</Latin>],
    ['موقع الأرض',   data.landSide],
  ];

  const featureCards = [
    ['الطابو',                data.tapu],
    ['الإطلالة',              viewsDisplay(data.views)],
    ['الموقع بالنسبة لتوكي',  data.tokiLocation],
  ];

  return (
    <div dir="rtl" style={{ fontFamily: AR }}>

      {/* ══════════════ PAGE 1 · cover + why invest (cream) ══════════════ */}
      <Page>
        <Body top={34} bottom={80}>
          {/* logo bar: rule · Invest Park · Ratib · rule (visual, left → right) */}
          {branded && (
            <div className="shrink-0 flex items-center" style={{ height: 68, marginTop: 4, gap: 14 }}>
              <div className="flex-1" style={{ height: 5, background: C.navy }} />
              <RatibBox w={124} h={56} pad="4px 6px" />
              <InvestParkBox w={134} h={68} pad="3px 10px" />
              <div className="flex-1" style={{ height: 5, background: C.navy }} />
            </div>
          )}

          <h1 className="shrink-0 text-center" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.35, marginTop: branded ? 12 : 24 }}>
            استثمر حيث تستثمر الدولة
          </h1>
          <h2 className="shrink-0 text-center" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.35, marginTop: 2 }}>
            أراضي المدينة الجديدة ( قناة اسطنبول )
          </h2>

          <Media
            k="aerial"
            src={FIXED_IMAGES.aerial}
            alt="المدينة الجديدة"
            min={190}
            max={branded ? 246 : 330}
            style={{ width: 'calc(100% + 28px)', marginInline: -14, marginTop: 8 }}
          />

          <div className="shrink-0" style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.4 }}>
              لماذا المدينة الجديدة من أبرز المناطق الاستثمارية في إسطنبول؟
            </h3>
            {REASONS.map(([h, p]) => (
              <div key={h} style={{ marginTop: 9 }}>
                <h4 style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.4 }}>{h}</h4>
                <p style={{ fontSize: 20, fontWeight: 400, lineHeight: 1.55, marginTop: 3 }}>{p}</p>
              </div>
            ))}
          </div>
        </Body>
        <Footer place={place} n={1} />
      </Page>

      {/* ══════════════ PAGE 2 · land before zoning (navy) ══════════════ */}
      <Page dark>
        <Header dark label="تفاصيل الأرض" place={place} />
        <Body>
          <Title style={{ marginTop: 14 }}>الأرض قبل التنظيم</Title>

          <div className="shrink-0 grid grid-cols-3" style={{ columnGap: 18, rowGap: 22, marginTop: 20 }}>
            {plotCards.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center"
                style={{ height: 110, background: C.cardNavy, border: '1px solid rgba(191,155,88,0.8)', padding: '0 10px' }}
              >
                <span style={{ color: C.goldLabel, fontSize: 19, fontWeight: 600, lineHeight: 1.3 }}>{label}</span>
                <span style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.3, marginTop: 10 }}>{value || '—'}</span>
              </div>
            ))}
          </div>

          <Media
            k="beforeMap"
            src={data.images.beforeMap}
            alt="الأرض قبل التنظيم"
            placeholder="خريطة الأرض قبل التنظيم"
            placeholderClassName={PH_DARK}
            min={300}
            max={480}
            rounded="rounded-lg"
            style={{ marginTop: 28 }}
          />
        </Body>
        <Footer dark place={place} n={2} />
      </Page>

      {/* ══════════════ PAGE 3 · land after zoning (cream) ══════════════ */}
      <Page>
        <Header label="بيانات التوزيع" place={place} />
        <Body bottom={62}>
          <Title size={38} style={{ marginTop: 10 }}>الأرض بعد التنظيم</Title>

          <div className="shrink-0" style={{ marginTop: 2 }}>
            {zoningRows.map(([label, value, latin]) => (
              <div
                key={label}
                className="flex items-center justify-between"
                style={{ height: 52, padding: '0 8px', borderBottom: `1px solid ${C.rowRule}` }}
              >
                <span style={{ fontSize: 24, fontWeight: 400 }}>{label}</span>
                {latin
                  ? <Latin size={23}>{value}</Latin>
                  : <span style={{ fontSize: 24, fontWeight: 700 }}>{value || '—'}</span>}
              </div>
            ))}
          </div>

          <Media
            k="afterMap"
            src={data.images.afterMap}
            alt="الأرض بعد التنظيم"
            placeholder="خريطة الأرض بعد التنظيم"
            placeholderClassName={PH_CREAM}
            min={280}
            max={452}
            style={{ width: 608, alignSelf: 'center', marginTop: 18 }}
          />

          <p className="shrink-0 text-right" style={{ fontSize: 13, lineHeight: 1.4, marginTop: 6 }}>
            بيانات الإعمار من المخطط السابق وقد تتغير عند اعتماد المخطط الجديد.
          </p>
        </Body>
        <Footer place={place} n={3} />
      </Page>

      {/* ══════════════ PAGE 4 · land features + canal map (navy) ══════════════ */}
      <Page dark>
        <Header dark label="موقع القطعة ومحيطها" place={place} />
        <Body>
          <Title style={{ marginTop: 14 }}>مميزات الأرض</Title>

          <div className="shrink-0 grid grid-cols-3" style={{ columnGap: 16, marginTop: 20 }}>
            {featureCards.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center"
                style={{
                  minHeight: 84, padding: '8px 6px', borderRadius: 10,
                  background: C.cardNavy2, border: '1.5px solid rgba(191,155,88,0.7)',
                }}
              >
                <span style={{ color: C.goldLabel, fontSize: 19, fontWeight: 600, lineHeight: 1.3 }}>{label}</span>
                <span style={{ fontSize: 19.5, fontWeight: 700, lineHeight: 1.35, marginTop: 6, textWrap: 'balance' }}>
                  {value || '—'}
                </span>
              </div>
            ))}
          </div>

          <Title size={26} style={{ marginTop: 22 }}>خريطة إسطنبول ومحيط القناة</Title>

          <Media
            k="canalMap"
            src={FIXED_IMAGES.canalMap}
            alt="خريطة إسطنبول ومحيط القناة"
            min={340}
            max={457}
            rounded="rounded-sm"
            style={{ marginTop: 12 }}
          />

          <div className="shrink-0 grid grid-cols-3" style={{ columnGap: 23, marginTop: 24, padding: '0 10px' }}>
            {PHASE_LEGEND.map(({ label, color }) => (
              <div
                key={label}
                className="flex items-center"
                style={{
                  height: 43, gap: 12, padding: '0 18px', borderRadius: 10,
                  background: C.cardNavy2, border: '1.5px solid rgba(191,155,88,0.55)',
                }}
              >
                <span className="shrink-0 rounded-full" style={{ width: 13, height: 13, background: color }} />
                <span style={{ fontSize: 20, fontWeight: 700 }}>{label}</span>
              </div>
            ))}
          </div>

          <p className="shrink-0 text-center" style={{ fontSize: 17, marginTop: 18, opacity: 0.9 }}>
            تلوين المراحل توضيحي بحسب الخريطة المرفقة
          </p>
        </Body>
        <Footer dark place={place} n={4} />
      </Page>

      {/* ══════════════ PAGE 5 · Yenişehir land map (cream) ══════════════ */}
      <Page last={!branded}>
        <Header label="أراضي المدينة الجديدة" place={place} />
        <Body bottom={90}>
          <Title size={38} style={{ marginTop: 10 }}>خريطة أراضي يني شهير</Title>
          <Media
            k="yenisehir"
            src={FIXED_IMAGES.yenisehir}
            alt="خريطة أراضي يني شهير"
            min={600}
            max={762}
            rounded="rounded-2xl"
            style={{ width: 540, alignSelf: 'center', marginTop: 14 }}
          />
        </Body>
        <Footer place={place} n={5} />
      </Page>

      {/* ══════════════ PAGE 6 · contact (cream, frame only) — branded only ══════════════ */}
      {branded && (
        <Page last>
          <div className="absolute flex flex-col items-center" style={{ top: 282, left: 50, right: 50 }}>
            <h2 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.35 }}>التواصل والاستفسار</h2>

            {/* visual, left → right: Invest Park · Ratib */}
            <div className="flex items-center" style={{ gap: 18, marginTop: 24 }}>
              <RatibBox w={230} h={107} pad="8px 4px" />
              <InvestParkBox w={215} h={152} pad="10px 12px" />
            </div>

            <div style={{ width: 427, height: 1.5, background: C.gold, marginTop: 17 }} />

            <div className="flex flex-col" style={{ gap: 26, marginTop: 30 }}>
              {CONTACTS.map((c) => (
                <div
                  key={c.handle}
                  dir="ltr"
                  style={{
                    width: 606, height: 133, padding: '0 30px', borderRadius: 14,
                    background: C.cardInk, color: C.cream, border: '1.5px solid #b59a6a',
                    fontFamily: LAT,
                  }}
                >
                  <div className="flex items-center justify-between" style={{ height: 68 }}>
                    <span style={{ fontSize: 24, fontWeight: 700 }}>{c.handle}</span>
                    <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '0.03em' }}>{c.phone}</span>
                  </div>
                  <div style={{ height: 1, background: 'rgba(244,235,218,0.22)' }} />
                  <div className="flex items-center justify-between" style={{ height: 62 }}>
                    <span style={{ fontSize: 16 }}>{c.socials}</span>
                    <span style={{ fontSize: 17, fontWeight: 700, color: C.goldWarm }}>WhatsApp</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Page>
      )}
    </div>
  );
};

export default NewCityLayout;
