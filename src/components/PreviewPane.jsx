import React from 'react';
import { useFlyerContext } from '../context/FlyerContext';

const Page = ({ children }) => (
  <div className="a4-page flex flex-col mx-auto shrink-0 bg-white" style={{ width: '794px', height: '1123px', transformOrigin: 'top center' }}>
    {children}
  </div>
);

const Header = ({ includeLogo }) => (
  <div className="flex items-center h-[100px] w-full shrink-0 pt-4">
    {includeLogo ? (
      <div className="flex items-center w-full h-full">
        <div className="w-[60px] h-full bg-[#2a2b2e]" />
        <img src="/logos/ratip-logo.png" alt="Ratip" className="h-12 ml-5 object-contain" />
        <img src="/logos/invest-park-logo.png" alt="Invest Park" className="h-12 ml-5 object-contain" />
        <div className="flex-1 h-6 bg-brand-teal ml-5" />
      </div>
    ) : (
      <div className="w-full h-full" />
    )}
  </div>
);

const Footer = () => (
  <div className="mt-auto flex flex-col w-full shrink-0">
    <div className="bg-[#2a2b2e] px-8 py-4 flex justify-between items-center">
      <div className="flex flex-col">
        <span className="text-white text-sm"><span className="text-brand-orange text-lg leading-none inline-block align-middle mb-1">•</span> +90 536 710 0890</span>
        <span className="text-white text-sm"><span className="text-brand-orange text-lg leading-none inline-block align-middle mb-1">•</span> +90 5522004455</span>
      </div>
      <div className="flex flex-col items-end text-brand-orange">
        <span className="tracking-widest font-bold mb-1">f  y  in  ig</span>
        <span className="font-bold text-white text-sm mt-1">ratibconsultant</span>
      </div>
    </div>
    <div className="h-4 bg-brand-teal w-full"></div>
  </div>
);

const PreviewPane = () => {
  const { formData } = useFlyerContext();

  return (
    <div className="w-full h-[800px] overflow-y-auto bg-dash-bg border border-dash-border rounded-lg p-8 custom-scrollbar">
      {/* Container to handle scaling based on typical container width. We'll use CSS transform for simple scaling */}
      <div id="flyer-capture-area" className="flex flex-col gap-8 scale-[0.6] sm:scale-75 md:scale-[0.8] lg:scale-100 origin-top">
        
        {/* PAGE 1 */}
        <Page>
          <Header includeLogo={formData.includeLogo} />
          <div className="px-12 py-10 flex flex-col grow rtl-text">
            <h1 className="text-4xl font-black text-center text-dash-bg mb-6">استثمر في مشروع قناة إسطنبول</h1>
            <h2 className="text-2xl font-bold text-center text-brand-orange mb-8">
              تملك أرض في مشروع القرن-قناة إسطنبول {formData.landArea} متر
            </h2>
            <p className="text-lg font-bold text-green-600 mb-6 mx-auto max-w-2xl text-center">
              مشروع القناة و المدينة الجديدة في تركيا يعتبر مشروع العصر بأبعاد كبيرة وصديق للبيئة
            </p>

            {formData.images.canalMap ? (
              <img src={formData.images.canalMap} alt="Canal Map" className="w-full h-80 object-cover rounded-xl shadow-md mb-8" />
            ) : (
              <div className="w-full h-80 bg-gray-100 rounded-xl flex items-center justify-center text-dash-muted mb-8 border-2 border-dashed">صورة الخريطة</div>
            )}

            <div className="space-y-4 text-base text-gray-700 leading-relaxed font-medium">
              <p>• مشروع قناة إسطنبول يُعتبر واحدًا من أضخم المشاريع في تاريخ تركيا ويهدف إلى ربط بين بحر الأسود وبحر مرمرة من خلال إنشاء قناة مائية موازية للبوسفور.</p>
              <p>• يُخطط أيضًا لإنشاء مدينة جديدة على ضفتي القناة تتضمن مجمعات سكنية ومراكز تجارية وبنية تحتية متقدمة لحل مشاكل مثل الازدحام وقلة الإسكان في اسطنبول. تهدف هذه المدينة الجديدة إلى أن تكون نموذجًا في التطور والاستدامة في تركيا.</p>
            </div>
          </div>
          <Footer />
        </Page>

        {/* PAGE 2 */}
        <Page>
          <Header includeLogo={false} />
          <div className="px-12 py-10 flex flex-col grow rtl-text">
            <h2 className="text-3xl font-black text-brand-teal mb-8">لماذا تعد المنطقة الاستثمارية الأبرز اسطنبول؟</h2>
            
            <div className="space-y-6 text-base text-gray-700 leading-relaxed font-medium mb-10">
              <p>• القرار الحكومي الصادر في 17 يناير 2022 يُمكن أن يحول الأراضي من استخدام زراعي إلى استخدام سكني. هذا يتيح تنظيم الأماكن بشكل جديد وسهل من خلال مواقع البلدية ووزارة المدن والتخطيط العمراني.</p>
              <p>• الشركة التركية الحكومية "توكي" قد بدأت ببناء حوالي 28,000 وحدة سكنية وتمديد البنية التحتية في مناطق المدينة الجديدة. هذا سيساهم في تشريع إنشاء مشاريع استثمارية كبيرة في المنطقة.</p>
              <p>• تم ربط الضفتين بواسطة 6 جسور رئيسية ضخمة، مما يقوي بنية النقل في المنطقة، وتم العمل على الجسر الأول الذي يشكل جزءًا أساسيًا من الطريق السريع كوزي مرمرة والذي يمتد على مسافة 450 كيلومتر من اسطنبول إلى أنقرة، ويتضمن مرورًا عبر مطار اسطنبول الجديد.</p>
              <p>• تمت تصريحات رسمية متعددة حول مشروع القناة، مع تأكيدات من رئيس الجمهورية حول دور المشروع في تعزيز القوة اللوجستية لتركيا في منطقة جغرافية واسعة. وزير النقل والبنية التحتية أكد استمرار أعمال البنية التحتية للقناة والمدينة الجديدة، مشيرًا إلى أن مشروع المدينة الجديدة قد بدأ وقد ينتهي قبل مشروع القناة.</p>
            </div>

            {formData.images.developmentPhoto ? (
              <img src={formData.images.developmentPhoto} alt="Development" className="w-full h-[400px] object-cover rounded-xl shadow-md" />
            ) : (
              <div className="w-full h-[400px] bg-gray-100 rounded-xl flex items-center justify-center text-dash-muted border-2 border-dashed mt-auto mb-4">صورة المنطقة</div>
            )}
          </div>
          <Footer />
        </Page>

        {/* PAGE 3 */}
        <Page>
          <Header includeLogo={false} />
          <div className="px-12 py-10 flex flex-col grow rtl-text">
            
            <table className="w-full border-collapse mb-10 mt-4 shadow-sm rounded-lg overflow-hidden border border-gray-200">
              <tbody>
                {[
                  ['المدينة', formData.city],
                  ['المنطقة', formData.district],
                  ['المحلة', formData.neighborhood],
                  ['المساحة', `${formData.landArea} متر مربع`]
                ].map(([label, value], i) => (
                  <tr key={i} className="border-b border-gray-200 last:border-0 hover:bg-gray-50">
                    <th className="bg-brand-teal text-white py-4 px-6 font-bold w-1/3 text-right">{label}</th>
                    <td className="py-4 px-6 text-brand-orange font-bold text-lg bg-white">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {formData.images.satelliteMap ? (
              <img src={formData.images.satelliteMap} alt="Satellite Map" className="w-full h-[350px] object-cover rounded-xl shadow-md mb-10" />
            ) : (
              <div className="w-full h-[350px] bg-gray-100 rounded-xl flex items-center justify-center text-dash-muted border-2 border-dashed mb-10">الخريطة الفضائية</div>
            )}

            <h3 className="text-2xl font-black text-brand-teal mb-6">مميزات الأرض بعد الفرز</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
              {formData.features.map((feature, i) => (
                <li key={i} className="flex items-start text-lg font-bold text-brand-orange">
                  <span className="ml-3 mt-1 text-brand-teal">❖</span>
                  <span className="break-words">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <Footer />
        </Page>

        {/* PAGE 4 */}
        <Page>
          <Header includeLogo={false} />
          <div className="px-12 py-10 flex flex-col grow rtl-text">
            <h2 className="text-3xl font-black text-brand-teal mb-2">تفاصيل الأرض على تنظيم البلدية بعد الفرز</h2>
            <h3 className="text-xl font-bold text-dash-bg mb-8">❖ الأرض بعد الفرز {formData.landAreaAfterDivision} متر مربع</h3>

            <table className="w-full border-collapse mb-8 shadow-sm rounded-lg overflow-hidden border border-gray-200">
              <tbody>
                {[
                  ['المحلة', formData.neighborhood],
                  ['عدد الطوابق', formData.numberOfFloors],
                  ['نسبة الإعمار', formData.constructionRatio],
                  ['نوع الإعمار', formData.constructionType],
                  ['النسبة المستقطعة', formData.deductionPercentage]
                ].map(([label, value], i) => (
                  <tr key={i} className="border-b border-gray-200 last:border-0 hover:bg-gray-50">
                    <th className="bg-brand-teal text-white py-3 px-6 font-bold w-1/3 text-right">{label}</th>
                    <td className="py-3 px-6 text-brand-orange font-bold text-lg bg-white">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-col gap-6 items-center">
              {formData.images.zoningMap1 ? (
                <img src={formData.images.zoningMap1} alt="Zoning 1" className="w-full h-[300px] object-cover rounded-xl shadow-md" />
              ) : (
                <div className="w-full h-[300px] bg-gray-100 rounded-xl flex items-center justify-center text-dash-muted border-2 border-dashed">الخريطة التنظيمية الاولى</div>
              )}
              {formData.images.zoningMap2 ? (
                <img src={formData.images.zoningMap2} alt="Zoning 2" className="w-full h-[300px] object-cover rounded-xl shadow-md" />
              ) : (
                <div className="w-full h-[300px] bg-gray-100 rounded-xl flex items-center justify-center text-dash-muted border-2 border-dashed">الخريطة التنظيمية الثانية</div>
              )}
            </div>
            
          </div>
          <Footer />
        </Page>

      </div>
    </div>
  );
};

export default PreviewPane;
