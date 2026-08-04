import React from 'react';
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


/* ─── Shared Header ──────────────────────────────────────────────────────── */
const PrintHeader = ({ includeLogo = true }) => (
  <div className="absolute top-0 left-0 w-[210mm] h-[130px] flex flex-row items-center justify-start bg-white z-50 pl-0" dir="ltr">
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
const InfoTable = ({ rows, compact = false }) => (
  <table
    className="w-full mb-4"
    style={{ borderCollapse: 'collapse', border: '1px solid #e5e7eb' }}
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
              width: '35%',
              padding: compact ? '8px 14px' : '10px 14px',
              fontSize: compact ? '17px' : '18px',
              borderLeft: '1px solid #e5e7eb',
            }}
          >
            {label}
          </td>
          {/* Value cell — left side in RTL */}
          <td
            className="bg-white text-[#F2A900] font-bold text-right"
            style={{
              width: '65%',
              padding: compact ? '8px 14px' : '10px 14px',
              fontSize: compact ? '18px' : '20px',
            }}
          >
            {value || ''}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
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

  return (
    /* dir="rtl" on root so all tables/text default to RTL */
    <div dir="rtl" className="font-['Cairo']" style={{ fontFamily: "'MadaniArabic', 'Cairo', sans-serif" }}>

      {/* ══════════════ PAGE 1: Canal Intro ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        {/* Content: padded top 125px (header) + hard bottom safety margin (footer) */}
        <div className="flex-1 flex flex-col justify-start gap-1 px-12 pt-[125px] pb-28 w-full">
          {/* Titles */}
          <div className="mt-12">
            <h1 className="text-center text-5xl font-bold text-[#2a2b2e] mb-3">
              استثمر في مشروع قناة إسطنبول
            </h1>
            <h2 className="text-center text-3xl font-bold text-[#F2A900] mb-3">
              تملك أرض في مشروع القرن-قناة إسطنبول {formData.landArea} متر
            </h2>
            <p className="text-center text-2xl font-semibold text-green-600 mb-6">
              مشروع القناة و المدينة الجديدة في تركيا يعتبر مشروع العصر بأبعاد كبيرة وصديق للبيئة
            </p>
          </div>

          {/* Canal map image */}
          {formData.images?.canalMap ? (
            <img
              src={formData.images.canalMap}
              alt="Canal Map"
              className="w-full object-cover rounded-lg my-1"
              style={{ height: '320px' }}
            />
          ) : (
            <div
              className="w-full rounded-lg flex items-center justify-center text-gray-400 text-xl border-2 border-dashed border-gray-300 my-1 bg-gray-50"
              style={{ height: '320px' }}
            >
              صورة الخريطة
            </div>
          )}

          {/* Body paragraphs - enlarged to text-[22px] with leading-tight */}
          <div className="mt-6">
            <p className="text-gray-700 text-right text-[22px] font-normal leading-tight mb-1">
              •مشروع قناة إسطنبول يُعتبر واحدًا من أضخم المشاريع في تاريخ تركيا ويهدف إلى ربط بين بحر الأسود وبحر مرمرة من خلال إنشاء قناة مائية موازية للبوسفور.
            </p>
            <p className="text-gray-700 text-right text-[22px] font-normal leading-tight">
              •يُخطط أيضًا لإنشاء مدينة جديدة على ضفتي القناة تتضمن مجمعات سكنية ومراكز تجارية وبنية تحتية متقدمة لحل مشاكل مثل الازدحام وقلة الإسكان في اسطنبول. تهدف هذه المدينة الجديدة إلى أن تكون نموذجًا في التطور والاستدامة في تركيا.
            </p>
          </div>
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

      {/* ══════════════ PAGE 2: Investment Reasons ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        <div className="flex-1 flex flex-col pt-32 pb-20 px-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-[#56aaa0] text-right mb-4">
              لماذا تعد المنطقة الاستثمارية الأبرز اسطنبول؟
            </h2>

            <ul className="flex flex-col space-y-4">
              <li className="text-gray-700 text-right text-xl font-normal leading-snug">
                •القرار الحكومي الصادر في 17 يناير 2022 يُمكن أن يحول الأراضي من استخدام زراعي إلى استخدام سكني. هذا يتيح تنظيم الأماكن بشكل جديد وسهل من خلال مواقع البلدية ووزارة المدن والتخطيط العمراني.
              </li>
              <li className="text-gray-700 text-right text-xl font-normal leading-snug">
                •الشركة التركية الحكومية "توكي" قد بدأت ببناء حوالي 28,000 وحدة سكنية وتمديد البنية التحتية في مناطق المدينة الجديدة. هذا سيساهم في تشريع إنشاء مشاريع استثمارية كبيرة في المنطقة.
              </li>
              <li className="text-gray-700 text-right text-xl font-normal leading-snug">
                •تم ربط الضفتين بواسطة 6 جسور رئيسية ضخمة، مما يقوي بنية النقل في المنطقة، وتم العمل على الجسر الأول الذي يشكل جزءًا أساسيًا من الطريق السريع كوزي مرمرة والذي يمتد على مسافة 450 كيلومتر من اسطنبول إلى أنقرة، ويتضمن مرورًا عبر مطار اسطنبول الجديد.
              </li>
              <li className="text-gray-700 text-right text-xl font-normal leading-snug">
                •تمت تصريحات رسمية متعددة حول مشروع القناة، مع تأكيدات من رئيس الجمهورية حول دور المشروع في تعزيز القوة اللوجستية لتركيا في منطقة جغرافية واسعة. وزير النقل والبنية التحتية أكد استمرار أعمال البنية التحتية للقناة والمدينة الجديدة، مشيرًا إلى أن مشروع المدينة الجديدة قد بدأ وقد ينتهي قبل مشروع القناة.
              </li>
            </ul>
          </div>

          {/* Development photo - controlled fixed height with safety margin above footer */}
          <div className="mb-10 w-full">
            {formData.images?.developmentPhoto ? (
              <img
                src={formData.images.developmentPhoto}
                alt="Development"
                className="h-[340px] w-full object-cover rounded-xl"
              />
            ) : (
              <div
                className="h-[340px] w-full flex items-center justify-center text-gray-400 text-xl border-2 border-dashed border-gray-300 bg-gray-50 rounded-xl"
              >
                صورة المنطقة
              </div>
            )}
          </div>
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

      {/* ══════════════ PAGE 3: Property Details + Features ══════════════ */}
      <PrintPage>
        <PrintHeader includeLogo={formData.includeLogo} />

        <div className="flex-1 flex flex-col pt-32 pb-32 px-12 w-full">
          {/* Location table */}
          <div className="mt-2">
            <InfoTable rows={[
              ['المدينة',  formData.city],
              ['المنطقة', formData.district],
              ['المحلة',  formData.neighborhood],
              ['المساحة', `${formData.landArea} متر مربع`],
            ]} />
          </div>

          {/* Satellite map - enlarged to fill empty space */}
          {formData.images?.satelliteMap ? (
            <img
              src={formData.images.satelliteMap}
              alt="Satellite"
              className="w-full h-[360px] object-cover rounded-xl mb-4"
            />
          ) : (
            <div
              className="w-full h-[360px] rounded-xl flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 bg-gray-50 mb-4"
              style={{ fontSize: '15px' }}
            >
              الخريطة الفضائية
            </div>
          )}

          {/* Features */}
          <div className="mt-5">
            <h2 className="text-2xl font-bold text-[#56aaa0] text-center w-full mb-6">
              مميزات الأرض بعد الفرز
            </h2>

            {/* 2-column RTL grid: justify-start anchors items to the right in RTL */}
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 w-full" dir="rtl">
              {(formData.features || []).map((f, i) => (
                <li
                  key={i}
                  className="flex flex-row items-center justify-start gap-4 text-xl text-right w-full text-[#F2A900] font-semibold"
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

        <div className="flex-1 flex flex-col px-12 pt-32 pb-32 w-full">
          <h2 className="text-2xl font-bold text-[#56aaa0] text-center mb-1">
            تفاصيل الأرض على تنظيم البلدية بعد الفرز
          </h2>
          <p className="text-center text-lg font-semibold text-[#2a2b2e] mb-2">
            ❖ الارض بعد الفرز {formData.landAreaAfterDivision} متر مربع
          </p>

          <InfoTable compact rows={[
            ['المحلة',           formData.neighborhood],
            ['عدد الطوابق',      formData.numberOfFloors],
            ['نسبة الإعمار',    formData.constructionRatio],
            ['نوع الإعمار',      formData.constructionType],
            ['النسبة المستقطعة', formData.deductionPercentage],
          ]} />

          {/* Map 1 — enlarged fixed height, shrink-0 prevents flex from squishing it */}
          {formData.images?.zoningMap1 ? (
            <img
              src={formData.images.zoningMap1}
              alt="Zoning Map 1"
              className="h-[260px] shrink-0 w-full object-cover rounded-xl mb-2"
            />
          ) : (
            <div
              className="h-[260px] shrink-0 w-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 bg-gray-50 mb-2 rounded-xl"
              style={{ fontSize: '14px' }}
            >
              الخريطة التنظيمية الاولى
            </div>
          )}

          {/* Map 2 — enlarged fixed height, shrink-0 prevents flex from squishing it */}
          {formData.images?.zoningMap2 ? (
            <img
              src={formData.images.zoningMap2}
              alt="Zoning Map 2"
              className="h-[260px] shrink-0 w-full object-cover rounded-xl"
            />
          ) : (
            <div
              className="h-[260px] shrink-0 w-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 bg-gray-50 rounded-xl"
              style={{ fontSize: '14px' }}
            >
              الخريطة التنظيمية الثانية
            </div>
          )}
        </div>

        {formData.includeLogo && <PrintFooter />}
      </PrintPage>

    </div>
  );
};

export default PrintLayout;
