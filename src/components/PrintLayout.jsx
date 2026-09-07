import React, { useRef, useCallback } from 'react';
import { useFlyerContext } from '../context/FlyerContext';

/* ─── SVG Social Icons (use currentColor so Tailwind text-[] classes control color) ─── */
const IconFacebook = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const IconTwitter = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const IconLinkedin = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const IconInstagram = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const IconWhatsapp = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.42 21.815c-1.551 0-3.072-.417-4.408-1.206l-4.82 1.265 1.288-4.698a9.4 9.4 0 0 1-1.306-4.787C2.174 7.215 6.31 3.08 11.42 3.08c2.518 0 4.885.98 6.666 2.76 1.78 1.78 2.76 4.148 2.76 6.666 0 5.17-4.136 9.309-9.426 9.309zm-4.996-2.529l.278.165a7.48 7.48 0 0 0 4.718 1.62c4.143 0 7.518-3.376 7.518-7.519 0-2.008-.781-3.896-2.202-5.316a7.46 7.46 0 0 0-5.316-2.201c-4.143 0-7.518 3.375-7.518 7.518 0 1.621.417 3.203 1.206 4.595l.18.287-.759 2.767 2.836-.745zM15.53 14.28c-.225-.113-1.332-.657-1.538-.731-.205-.075-.356-.113-.507.112-.15.225-.58.732-.712.882-.13.15-.262.169-.487.056-.225-.112-.951-.35-1.813-1.118-.671-.598-1.124-1.337-1.254-1.562-.13-.225-.014-.347.098-.459.102-.102.225-.262.338-.393.112-.131.15-.225.225-.375.075-.15.038-.281-.019-.393-.056-.113-.507-1.22-.694-1.67-.182-.44-.367-.381-.507-.388-.13-.006-.28-.008-.431-.008a.82.82 0 0 0-.594.275c-.206.225-.788.77-.788 1.876 0 1.107.807 2.176.92 2.326.112.15 1.587 2.42 3.844 3.394.536.231.954.37 1.282.473.538.17 1.026.146 1.412.088.431-.064 1.332-.544 1.519-1.07.188-.526.188-.976.132-1.07-.056-.094-.206-.15-.431-.263z"/>
  </svg>
);
const IconPhone = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);


/* ─── Layout metrics ──────────────────────────────────────────────────────
   `includeLogo` drives BOTH the header logos and whether the footer renders, so
   every page has exactly two vertical budgets to satisfy. Rather than guess how
   the Arabic copy wraps, each page nominates its image(s) as a *slack absorber*
   (`FlexMedia`): they grow into the room freed by the missing footer and shrink
   first when copy runs longer than budgeted. Overflow is therefore structurally
   impossible in either configuration, on every page.

   `scale` is published as the `--s` custom property on the page's content box;
   type sizes, table padding and margins are all `calc(<base>px * var(--s, 1))`,
   so a logo-free page fills its extra room proportionally rather than by
   stretching one element.

   To retune a page, change these numbers — not the individual elements.
─────────────────────────────────────────────────────────────────────────────── */
const HEADER_H = { withLogo: 130, bare: 96 };

/* Shared page margins. The header paints a white z-50 band over the content, so
   padTop must clear its full height. padBottom = footer (110px) + a visual
   gutter, because `justify-between` pushes the last block flush to that edge. */
const PAD = {
  chrome: { top: 132, bottom: 150 },
  bare:   { top: 104, bottom: 84 },
};

/* Per-page: how hard to scale type, and how far each page's media may flex. */
const PAGES = {
  1: { chrome: { scale: 1,    lead: 1.30, media: { min: 240, max: 360 } },   // titles / map / body
       bare:   { scale: 1.08, lead: 1.45, media: { min: 260, max: 430 } } },
  2: { chrome: { scale: 1,    lead: 1.40, media: { min: 210, max: 340 } },   // 4 long bullets + photo
       bare:   { scale: 1.05, lead: 1.50, media: { min: 230, max: 430 } } },
  3: { chrome: { scale: 1,    lead: 1.30, media: { min: 250, max: 380 } },   // table / map / features
       bare:   { scale: 1.06, lead: 1.40, media: { min: 270, max: 470 } } },
  4: { chrome: { scale: 1,    media: { min: 200, max: 330 } },               // 2-col grid + two maps
       bare:   { scale: 1.06, media: { min: 220, max: 420 } } },              // (no body copy, so no lead)
};

/* ─── Flexible media block ───────────────────────────────────────────────────
   Does two jobs.

   1. Slack absorber. `flex: 1 1 auto` between min and max means it takes up
      whatever vertical space the copy on the page did not, and gives space back
      before anything can spill past the page edge.

   2. Drag-to-pan. With `object-fit: cover` an image always has hidden pixels on
      one axis; dragging slides it under the box by moving `object-position`, so
      the user chooses the crop instead of accepting the centred default. The
      chosen framing lives in context, not in the DOM, so the hidden print copy
      renders exactly what the preview showed.

   While a drag is in flight the position is written straight to the node and
   only committed to context on release: a context write per pointermove would
   re-render both PrintLayout trees (8 pages) on every mouse move.
─────────────────────────────────────────────────────────────────────────────── */
const clampPct = (n) => Math.min(100, Math.max(0, n));
const CENTERED = { x: 50, y: 50 };

const PAN_HINT = 'اسحب لتأطير الصورة · نقرتان لإعادة التوسيط';

const FlexMedia = ({ imageKey, src, alt, placeholder, min, max, rounded = 'rounded-xl', gapAfter = 0 }) => {
  const { formData, updateImagePosition } = useFlyerContext();
  const pos = formData.imagePositions?.[imageKey] || CENTERED;

  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const dragRef = useRef(null);

  /* How many pixels are hidden on each axis, and how much the preview's CSS
     transform is shrinking us by (so a drag tracks the cursor at any zoom). */
  const measure = useCallback(() => {
    const box = boxRef.current, img = imgRef.current;
    if (!box || !img || !img.naturalWidth || !img.naturalHeight) return null;
    const bw = box.clientWidth, bh = box.clientHeight;
    if (!bw || !bh) return null;
    const cover = Math.max(bw / img.naturalWidth, bh / img.naturalHeight);
    return {
      overflowX: img.naturalWidth * cover - bw,
      overflowY: img.naturalHeight * cover - bh,
      zoom: box.getBoundingClientRect().width / bw || 1,
    };
  }, []);

  /* Cursor and tooltip are written straight to the node. They are a hover
     affordance, not state React needs to own, and keeping them out of state
     avoids re-rendering both PrintLayout trees on hover and mid-drag. */
  const onPointerEnter = (e) => {
    const m = measure();
    const can = !!m && (m.overflowX > 1 || m.overflowY > 1);
    e.currentTarget.style.cursor = can ? 'grab' : 'default';
    e.currentTarget.title = can ? PAN_HINT : '';
  };

  const onPointerDown = (e) => {
    if (!src || e.button !== 0) return;
    const m = measure();
    if (!m || (m.overflowX <= 1 && m.overflowY <= 1)) return;
    dragRef.current = { sx: e.clientX, sy: e.clientY, from: pos, ...m };
    // capture keeps the drag alive past the image edge; not fatal if refused
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* no capture */ }
    e.currentTarget.style.cursor = 'grabbing';
    e.preventDefault();
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || !imgRef.current) return;
    const dx = (e.clientX - d.sx) / d.zoom;
    const dy = (e.clientY - d.sy) / d.zoom;
    // drag right → image slides right → more of its left edge shows → x% falls
    const next = {
      x: d.overflowX > 1 ? clampPct(d.from.x - (dx / d.overflowX) * 100) : d.from.x,
      y: d.overflowY > 1 ? clampPct(d.from.y - (dy / d.overflowY) * 100) : d.from.y,
    };
    d.latest = next;
    imgRef.current.style.objectPosition = `${next.x}% ${next.y}%`;
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    e.currentTarget.style.cursor = 'grab';
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already gone */ }
    if (d.latest) updateImagePosition(imageKey, d.latest);
  };

  return (
    <div
      ref={boxRef}
      className={`w-full overflow-hidden ${rounded}`}
      style={{
        flex: '1 1 auto',
        minHeight: `${min}px`,
        maxHeight: `${max}px`,
        marginBottom: gapAfter ? `calc(${gapAfter}px * var(--s, 1))` : undefined,
      }}
    >
      {src ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          onPointerEnter={onPointerEnter}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={() => updateImagePosition(imageKey, CENTERED)}
          className="w-full h-full object-cover select-none"
          style={{ objectPosition: `${pos.x}% ${pos.y}%`, touchAction: 'none' }}
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center text-gray-400 text-xl border-2 border-dashed border-gray-300 bg-gray-50 ${rounded}`}>
          {placeholder}
        </div>
      )}
    </div>
  );
};

/* ─── Shared Header ──────────────────────────────────────────────────────── */
const PrintHeader = ({ includeLogo = true }) => (
  <div
    className="absolute top-0 left-0 w-[210mm] flex flex-row items-center justify-start bg-white z-50 pl-0"
    style={{ height: `${includeLogo ? HEADER_H.withLogo : HEADER_H.bare}px` }}
    dir="ltr"
  >
    {/* 1. Dark Box (Always visible) */}
    <div className="w-[60px] h-[60px] bg-[#333639] shrink-0"></div>

    {/* 2. Logos (Conditionally visible based on includeLogo toggle) */}
    {includeLogo && (
      <div className="flex flex-row items-center">
        <img
          src={`${import.meta.env.BASE_URL}logos/Ratib logo.png`}
          alt="Ratib"
          className="h-32 w-auto object-contain ml-6 shrink-0"
        />
        <img
          src={`${import.meta.env.BASE_URL}logos/inv logo-01.png`}
          alt="Invest Park"
          className="h-32 w-auto object-contain ml-6 shrink-0"
        />
      </div>
    )}

    {/* 3. Teal Line (Always visible) */}
    <div className="flex-1 h-[16px] bg-[#56aaa0] ml-8"></div>
  </div>
);

/* ─── Shared Footer ──────────────────────────────────────────────────────── */
const PrintFooter = () => (
  <div 
    className="absolute bottom-0 left-0 right-0 w-[210mm] h-[110px] bg-[#333639] border-b-[16px] border-[#56aaa0] px-12 py-4 flex flex-row justify-between items-center z-50 font-['Cairo']" 
    dir="ltr"
  >
    {/* 1. LEFT SIDE (Phone Numbers) */}
    <div className="flex flex-col items-start gap-1 text-white text-xl">
      <div className="flex flex-row items-center gap-3">
        <IconWhatsapp className="w-5 h-5 text-[#e38877] shrink-0" />
        <span dir="ltr">+90 536 710 0890</span>
      </div>
      <div className="flex flex-row items-center gap-3">
        <IconPhone className="w-5 h-5 text-[#e38877] shrink-0" />
        <span dir="ltr">+90 552 200 4455</span>
      </div>
    </div>

    {/* 2. RIGHT SIDE (Social Media) */}
    <div className="flex flex-col items-start gap-1 text-white">
      <div className="flex flex-row items-center gap-2 text-[#e38877]">
        <IconInstagram className="w-5 h-5" />
        <IconLinkedin className="w-5 h-5" />
        <IconTwitter className="w-5 h-5" />
        <IconFacebook className="w-5 h-5" />
      </div>
      <div className="tracking-wide text-2xl font-normal font-['Cairo'] mt-1">
        ratibconsultant
      </div>
    </div>
  </div>
);

/* ─── Info Table (RTL: label on right=teal, value on left=orange) ─────────── */
const InfoTable = ({ rows }) => {
  const cell = { padding: `calc(10px * var(--s, 1)) calc(14px * var(--s, 1))` };
  return (
    <table
      className="w-full shrink-0"
      style={{
        borderCollapse: 'collapse',
        border: '1px solid #e5e7eb',
        marginBottom: `calc(16px * var(--s, 1))`,
      }}
    >
      <tbody>
        {rows.map(([label, value], i) => (
          <tr
            key={i}
            style={{ borderBottom: i < rows.length - 1 ? '1px solid #e5e7eb' : 'none' }}
          >
            {/* Label cell — right side in RTL (rendered first in DOM for RTL) */}
            <td
              className="bg-[#4A9B9B] text-white font-bold text-right"
              style={{
                ...cell,
                width: '35%',
                fontSize: `calc(18px * var(--s, 1))`,
                borderLeft: '1px solid #e5e7eb',
              }}
            >
              {label}
            </td>
            {/* Value cell — left side in RTL */}
            <td
              className="bg-white text-[#F2A900] font-bold text-right"
              style={{ ...cell, width: '65%', fontSize: `calc(20px * var(--s, 1))` }}
            >
              {value || ''}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/* ─── Info Grid ──────────────────────────────────────────────────────────────
   The same label/value language as InfoTable, laid out two-per-row so five short
   fields cost three rows instead of five. The height that buys is handed to the
   zoning maps below. A fixed label column keeps every value edge aligned; an odd
   field count simply leaves the last slot empty rather than stretching a cell
   into a wide band of dead white.
─────────────────────────────────────────────────────────────────────────────── */
const InfoGrid = ({ rows }) => (
  <div
    className="grid grid-cols-2 w-full shrink-0"
    dir="rtl"
    style={{
      columnGap: 'calc(10px * var(--s, 1))',
      rowGap: 'calc(8px * var(--s, 1))',
      marginBottom: 'calc(14px * var(--s, 1))',
    }}
  >
    {rows.map(([label, value], i) => (
      <div
        key={i}
        className="flex flex-row items-stretch overflow-hidden"
        style={{ border: '1px solid #e5e7eb' }}
      >
        <div
          className="bg-[#4A9B9B] text-white font-bold text-right flex items-center shrink-0"
          style={{
            width: 'calc(170px * var(--s, 1))',
            padding: 'calc(7px * var(--s, 1)) calc(12px * var(--s, 1))',
            fontSize: 'calc(16px * var(--s, 1))',
          }}
        >
          {label}
        </div>
        <div
          className="bg-white text-[#F2A900] font-bold text-right flex items-center"
          style={{
            flex: 1,
            padding: 'calc(7px * var(--s, 1)) calc(12px * var(--s, 1))',
            fontSize: 'calc(17px * var(--s, 1))',
          }}
        >
          {value || ''}
        </div>
      </div>
    ))}
  </div>
);

/* ─── Page Wrapper ───────────────────────────────────────────────────────── */
const PrintPage = ({ children, breakAfter = true }) => (
  <div
    className="relative bg-white overflow-hidden flex flex-col mx-auto"
    style={{
      width: '210mm',
      height: '297mm',
      pageBreakAfter: breakAfter ? 'always' : 'auto',
      breakAfter: breakAfter ? 'page' : 'auto',
    }}
  >
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════════════════════════
   PrintLayout — 4 hard-coded A4 pages
══════════════════════════════════════════════════════════════════════════════ */
const PrintLayout = () => {
  const { formData } = useFlyerContext();

  const chrome = formData.includeLogo;
  const pad = chrome ? PAD.chrome : PAD.bare;
  const cfg = (n) => PAGES[n][chrome ? 'chrome' : 'bare'];
  const [p1, p2, p3, p4] = [cfg(1), cfg(2), cfg(3), cfg(4)];

  /* Every page gets the same frame: reserved chrome + the page's scale factor. */
  const frame = (m) => ({
    paddingTop: `${pad.top}px`,
    paddingBottom: `${pad.bottom}px`,
    '--s': m.scale,
  });

  return (
    /* dir="rtl" on root so all tables/text default to RTL */
    <div dir="rtl" className="font-['Cairo']" style={{ fontFamily: "'MadaniArabic', 'Cairo', sans-serif" }}>

      {/* ══════════════ PAGE 1: Canal Intro ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        {/* Content: padding reserves the header, and the footer only when it renders */}
        <div className="flex-1 min-h-0 flex flex-col justify-between px-12 w-full" style={frame(p1)}>
          {/* Titles */}
          <div className="shrink-0" style={{ marginTop: 'calc(36px * var(--s))' }}>
            <h1
              className="text-center font-bold text-[#2a2b2e]"
              /* Width-bound: measured to wrap onto a second line above 50.4px at this
                 column width, so the uplift is capped before it orphans a word. */
              style={{ fontSize: 'min(calc(48px * var(--s)), 50px)', lineHeight: 1.18, marginBottom: 'calc(14px * var(--s))' }}
            >
              استثمر في مشروع قناة إسطنبول
            </h1>
            <h2
              className="text-center font-bold text-[#F2A900]"
              /* Same cap (wraps above ~33px, and landArea makes this string variable). */
              style={{ fontSize: 'min(calc(30px * var(--s)), 32px)', lineHeight: 1.25, marginBottom: 'calc(14px * var(--s))' }}
            >
              تملك أرض في مشروع القرن-قناة إسطنبول {formData.landArea} متر
            </h2>
            <p
              className="text-center font-semibold text-green-600"
              style={{ fontSize: 'calc(24px * var(--s))', lineHeight: 1.35 }}
            >
              مشروع القناة و المدينة الجديدة في تركيا يعتبر مشروع العصر بأبعاد كبيرة وصديق للبيئة
            </p>
          </div>

          {/* Canal map — slack absorber for this page */}
          <FlexMedia
            imageKey="canalMap"
            src={formData.images?.canalMap}
            alt="Canal Map"
            placeholder="صورة الخريطة"
            min={p1.media.min}
            max={p1.media.max}
            rounded="rounded-lg"
          />

          {/* Body paragraphs */}
          <div className="shrink-0" style={{ marginTop: 'calc(10px * var(--s))' }}>
            <p
              className="text-gray-700 text-right font-normal"
              style={{ fontSize: 'calc(22px * var(--s))', lineHeight: p1.lead, marginBottom: 'calc(8px * var(--s))' }}
            >
              •مشروع قناة إسطنبول يُعتبر واحدًا من أضخم المشاريع في تاريخ تركيا ويهدف إلى ربط بين بحر الأسود وبحر مرمرة من خلال إنشاء قناة مائية موازية للبوسفور.
            </p>
            <p
              className="text-gray-700 text-right font-normal"
              style={{ fontSize: 'calc(22px * var(--s))', lineHeight: p1.lead }}
            >
              •يُخطط أيضًا لإنشاء مدينة جديدة على ضفتي القناة تتضمن مجمعات سكنية ومراكز تجارية وبنية تحتية متقدمة لحل مشاكل مثل الازدحام وقلة الإسكان في اسطنبول. تهدف هذه المدينة الجديدة إلى أن تكون نموذجًا في التطور والاستدامة في تركيا.
            </p>
          </div>
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

      {/* ══════════════ PAGE 2: Investment Reasons ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        <div className="flex-1 min-h-0 flex flex-col justify-between px-12 w-full" style={frame(p2)}>
          <div className="shrink-0">
            <h2
              className="font-bold text-[#56aaa0] text-right"
              style={{ fontSize: 'min(calc(30px * var(--s)), 33px)', lineHeight: 1.25, marginBottom: 'calc(16px * var(--s))' }}
            >
              لماذا تعد المنطقة الاستثمارية الأبرز اسطنبول؟
            </h2>

            <ul className="flex flex-col" style={{ gap: 'calc(14px * var(--s))' }}>
              <li
                className="text-gray-700 text-right font-normal"
                style={{ fontSize: 'calc(20px * var(--s))', lineHeight: p2.lead }}
              >
                •القرار الحكومي الصادر في 17 يناير 2022 يُمكن أن يحول الأراضي من استخدام زراعي إلى استخدام سكني. هذا يتيح تنظيم الأماكن بشكل جديد وسهل من خلال مواقع البلدية ووزارة المدن والتخطيط العمراني.
              </li>
              <li
                className="text-gray-700 text-right font-normal"
                style={{ fontSize: 'calc(20px * var(--s))', lineHeight: p2.lead }}
              >
                •الشركة التركية الحكومية "توكي" قد بدأت ببناء حوالي 28,000 وحدة سكنية وتمديد البنية التحتية في مناطق المدينة الجديدة. هذا سيساهم في تشريع إنشاء مشاريع استثمارية كبيرة في المنطقة.
              </li>
              <li
                className="text-gray-700 text-right font-normal"
                style={{ fontSize: 'calc(20px * var(--s))', lineHeight: p2.lead }}
              >
                •تم ربط الضفتين بواسطة 6 جسور رئيسية ضخمة، مما يقوي بنية النقل في المنطقة، وتم العمل على الجسر الأول الذي يشكل جزءًا أساسيًا من الطريق السريع كوزي مرمرة والذي يمتد على مسافة 450 كيلومتر من اسطنبول إلى أنقرة، ويتضمن مرورًا عبر مطار اسطنبول الجديد.
              </li>
              <li
                className="text-gray-700 text-right font-normal"
                style={{ fontSize: 'calc(20px * var(--s))', lineHeight: p2.lead }}
              >
                •تمت تصريحات رسمية متعددة حول مشروع القناة، مع تأكيدات من رئيس الجمهورية حول دور المشروع في تعزيز القوة اللوجستية لتركيا في منطقة جغرافية واسعة. وزير النقل والبنية التحتية أكد استمرار أعمال البنية التحتية للقناة والمدينة الجديدة، مشيرًا إلى أن مشروع المدينة الجديدة قد بدأ وقد ينتهي قبل مشروع القناة.
              </li>
            </ul>
          </div>

          {/* Development photo — slack absorber for this page */}
          <FlexMedia
            imageKey="developmentPhoto"
            src={formData.images?.developmentPhoto}
            alt="Development"
            placeholder="صورة المنطقة"
            min={p2.media.min}
            max={p2.media.max}
          />
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

      {/* ══════════════ PAGE 3: Property Details + Features ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        <div className="flex-1 min-h-0 flex flex-col justify-between px-12 w-full" style={frame(p3)}>
          {/* Location table */}
          <div className="shrink-0">
            <InfoTable rows={[
              ['المدينة',  formData.city],
              ['المنطقة', formData.district],
              ['المحلة',  formData.neighborhood],
              ['المساحة', `${formData.landArea} متر مربع`],
            ]} />
          </div>

          {/* Satellite map — slack absorber for this page */}
          <FlexMedia
            imageKey="satelliteMap"
            src={formData.images?.satelliteMap}
            alt="Satellite"
            placeholder="الخريطة الفضائية"
            min={p3.media.min}
            max={p3.media.max}
          />

          {/* Features */}
          <div className="shrink-0" style={{ marginTop: 'calc(12px * var(--s))' }}>
            <h2
              className="font-bold text-[#56aaa0] text-center w-full"
              style={{ fontSize: 'calc(24px * var(--s))', lineHeight: 1.3, marginBottom: 'calc(20px * var(--s))' }}
            >
              مميزات الأرض بعد الفرز
            </h2>

            {/* 2-column RTL grid: justify-start anchors items to the right in RTL */}
            <ul
              className="grid grid-cols-2 w-full"
              style={{ columnGap: 'calc(32px * var(--s))', rowGap: 'calc(16px * var(--s))' }}
              dir="rtl"
            >
              {(formData.features || []).map((f, i) => (
                <li
                  key={i}
                  className="flex flex-row items-center justify-start gap-4 text-right w-full text-[#F2A900] font-semibold"
                  style={{ fontSize: 'calc(20px * var(--s))', lineHeight: p3.lead }}
                >
                  {/* Bullet before text in JSX → appears on right in RTL flow */}
                  <span className="text-[#56aaa0] shrink-0">○</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

      {/* ══════════════ PAGE 4: Zoning Details + Two Maps (stacked) ══════════════ */}
      <PrintPage breakAfter={false}>
        <PrintHeader includeLogo={formData.includeLogo} />

        <div className="flex-1 min-h-0 flex flex-col justify-between px-12 w-full" style={frame(p4)}>
          <div className="shrink-0">
            <h2
              className="font-bold text-[#56aaa0] text-center"
              style={{ fontSize: 'calc(24px * var(--s))', lineHeight: 1.3, marginBottom: 'calc(4px * var(--s))' }}
            >
              تفاصيل الأرض على تنظيم البلدية بعد الفرز
            </h2>
            <p
              className="text-center font-semibold text-[#2a2b2e]"
              style={{ fontSize: 'calc(18px * var(--s))', lineHeight: 1.35, marginBottom: 'calc(8px * var(--s))' }}
            >
              ❖ الارض بعد الفرز {formData.landAreaAfterDivision} متر مربع
            </p>
          </div>

          <InfoGrid rows={[
            ['المحلة',           formData.neighborhood],
            ['عدد الطوابق',      formData.numberOfFloors],
            ['نسبة الإعمار',    formData.constructionRatio],
            ['نوع الإعمار',      formData.constructionType],
            ['النسبة المستقطعة', formData.deductionPercentage],
          ]} />

          {/* Zoning maps — the two absorbers share this page's leftover space */}
          <FlexMedia
            imageKey="zoningMap1"
            src={formData.images?.zoningMap1}
            alt="Zoning Map 1"
            placeholder="الخريطة التنظيمية الاولى"
            min={p4.media.min}
            max={p4.media.max}
            gapAfter={10}
          />

          <FlexMedia
            imageKey="zoningMap2"
            src={formData.images?.zoningMap2}
            alt="Zoning Map 2"
            placeholder="الخريطة التنظيمية الثانية"
            min={p4.media.min}
            max={p4.media.max}
          />
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

    </div>
  );
};

export default PrintLayout;
