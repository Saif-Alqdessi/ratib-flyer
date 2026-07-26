import React from 'react';
import { Document, Page, View, Image, Text, StyleSheet, Font, Svg, Path } from '@react-pdf/renderer';

const PhoneIcon = () => (
  <Svg viewBox="0 0 24 24" width="12" height="12">
    <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const WhatsappIcon = () => (
  <Svg viewBox="0 0 24 24" width="12" height="12">
    <Path d="M11.42 21.815c-1.551 0-3.072-.417-4.408-1.206l-4.82 1.265 1.288-4.698a9.4 9.4 0 0 1-1.306-4.787C2.174 7.215 6.31 3.08 11.42 3.08c2.518 0 4.885.98 6.666 2.76 1.78 1.78 2.76 4.148 2.76 6.666 0 5.17-4.136 9.309-9.426 9.309zm-4.996-2.529l.278.165a7.48 7.48 0 0 0 4.718 1.62c4.143 0 7.518-3.376 7.518-7.519 0-2.008-.781-3.896-2.202-5.316a7.46 7.46 0 0 0-5.316-2.201c-4.143 0-7.518 3.375-7.518 7.518 0 1.621.417 3.203 1.206 4.595l.18.287-.759 2.767 2.836-.745z M15.53 14.28c-.225-.113-1.332-.657-1.538-.731-.205-.075-.356-.113-.507.112-.15.225-.58 .732-.712.882-.13.15-.262.169-.487.056-.225-.112-.951-.35-1.813-1.118-.671-.598-1.124-1.337-1.254-1.562-.13-.225-.014-.347.098-.459.102-.102.225-.262.338-.393.112-.131.15-.225.225-.375.075-.15.038-.281-.019-.393-.056-.113-.507-1.22-.694-1.67-.182-.44-.367-.381-.507-.388-.13-.006-.28-.008-.431-.008a.82.82 0 0 0-.594.275c-.206.225-.788.77-.788 1.876 0 1.107.807 2.176.92 2.326.112.15 1.587 2.42 3.844 3.394.536.231.954.37 1.282.473.538.17 1.026.146 1.412.088.431-.064 1.332-.544 1.519-1.07.188-.526.188-.976.132-1.07-.056-.094-.206-.15-.431-.263z" fill="#F2A900" />
  </Svg>
);

const FacebookIcon = () => (
  <Svg viewBox="0 0 24 24" width="14" height="14">
    <Path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TwitterIcon = () => (
  <Svg viewBox="0 0 24 24" width="14" height="14">
    <Path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LinkedinIcon = () => (
  <Svg viewBox="0 0 24 24" width="14" height="14">
    <Path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M2 9h4v12H2z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const InstagramIcon = () => (
  <Svg viewBox="0 0 24 24" width="14" height="14">
    <Path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M17.5 6.5h.01" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// Register Arabic font
Font.register({
  family: 'Cairo',
  src: 'https://fonts.gstatic.com/s/cairo/v28/SLXVc1nY6Hkv2XpqY-sw-qZq-b_FwM7t_A.ttf',
});

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'column',
    fontFamily: 'Cairo',
    paddingTop: 100,
    paddingBottom: 80,
    position: 'relative',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingTop: 15,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    height: 40,
    objectFit: 'contain',
  },
  headerBar: {
    flex: 1,
    height: 20,
    backgroundColor: '#4A9B9B',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#FFFFFF',
  },
  footerTop: {
    backgroundColor: '#2a2b2e',
    paddingHorizontal: 30,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerBottom: {
    height: 15,
    backgroundColor: '#4A9B9B',
    width: '100%',
  },
  footerTextWhite: {
    color: '#FFFFFF',
    fontSize: 10,
    marginBottom: 4,
  },
  footerSocials: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  footerSocialHandle: {
    color: '#FFFFFF',
    fontSize: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
  },
  title1: {
    fontSize: 24,
    textAlign: 'center',
    color: '#2a2b2e',
    marginBottom: 15,
  },
  title2: {
    fontSize: 18,
    textAlign: 'center',
    color: '#F2A900',
    marginBottom: 20,
  },
  title3: {
    fontSize: 20,
    textAlign: 'right',
    color: '#4A9B9B',
    marginBottom: 15,
  },
  title4: {
    fontSize: 14,
    textAlign: 'right',
    color: '#2a2b2e',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#16a34a',
    textAlign: 'center',
    marginBottom: 15,
  },
  paragraph: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'right',
    marginBottom: 10,
    lineHeight: 1.5,
  },
  image: {
    width: '100%',
    height: 250,
    objectFit: 'cover',
    borderRadius: 8,
    marginBottom: 15,
  },
  placeholderBox: {
    width: '100%',
    height: 250,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    marginBottom: 20,
    flexDirection: 'column',
  },
  tableRow: {
    flexDirection: 'row-reverse',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tableRowLast: {
    flexDirection: 'row-reverse',
  },
  tableLabel: {
    backgroundColor: '#4A9B9B',
    color: '#FFFFFF',
    padding: 10,
    width: '33%',
    textAlign: 'right',
    fontSize: 12,
  },
  tableValue: {
    backgroundColor: '#FFFFFF',
    color: '#F2A900',
    padding: 10,
    width: '67%',
    textAlign: 'right',
    fontSize: 14,
  },
  featuresGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
  },
  featureItem: {
    flexDirection: 'row-reverse',
    marginBottom: 10,
    width: '50%',
  },
  featureText: {
    color: '#F2A900',
    fontSize: 12,
    textAlign: 'right',
    paddingRight: 10,
  },
  featureIcon: {
    color: '#4A9B9B',
    fontSize: 12,
  },
  imagesRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    width: '100%',
  },
  halfImage: {
    width: '48%',
    height: 200,
    objectFit: 'cover',
    borderRadius: 8,
  },
  halfPlaceholder: {
    width: '48%',
    height: 200,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
  },
  title3_p4: {
    fontSize: 16,
    textAlign: 'right',
    color: '#4A9B9B',
    marginBottom: 8,
  },
  title4_p4: {
    fontSize: 12,
    textAlign: 'right',
    color: '#2a2b2e',
    marginBottom: 8,
  },
  table_p4: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'column',
  },
  tableLabel_p4: {
    backgroundColor: '#4A9B9B',
    color: '#FFFFFF',
    padding: 6,
    width: '33%',
    textAlign: 'right',
    fontSize: 11,
  },
  tableValue_p4: {
    backgroundColor: '#FFFFFF',
    color: '#F2A900',
    padding: 6,
    width: '67%',
    textAlign: 'right',
    fontSize: 12,
  },
  mapsRow: {
    flexDirection: 'row-reverse',
    width: '100%',
    margin: 0,
    padding: 0,
  },
  mapHalf: {
    width: '50%',
    margin: 0,
    padding: 0,
  },
  mapImage: {
    height: 140,
    width: '100%',
    objectFit: 'cover',
    margin: 0,
    padding: 0,
  },
  mapPlaceholder: {
    height: 140,
    width: '100%',
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    margin: 0,
    padding: 0,
  },
});

// No `fixed` prop — we hardcode Header into every Page
const Header = ({ includeLogo }) => (
  <View style={styles.header}>
    {includeLogo ? (
      <>
        <View style={{ width: 60, height: 40, backgroundColor: '#2a2b2e' }} />
        <Image src={`${import.meta.env.BASE_URL}logos/Ratib logo.png`} style={[styles.logo, { marginLeft: 20 }]} />
        <Image src={`${import.meta.env.BASE_URL}logos/inv logo-01.png`} style={[styles.logo, { marginLeft: 20 }]} />
        <View style={[styles.headerBar, { marginLeft: 20 }]} />
      </>
    ) : null}
  </View>
);

// No `fixed` prop — we hardcode Footer into every Page
const Footer = () => (
  <View style={styles.footer}>
    <View style={styles.footerTop}>
      <View>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 4 }}>
          <View style={{ marginRight: 8 }}><WhatsappIcon /></View>
          <Text style={[styles.footerTextWhite, { marginBottom: 0 }]}>{'\u202A+90 536 710 0890\u202C'}</Text>
        </View>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
          <View style={{ marginRight: 8 }}><PhoneIcon /></View>
          <Text style={[styles.footerTextWhite, { marginBottom: 0 }]}>{'\u202A+90 552 200 4455\u202C'}</Text>
        </View>
      </View>
      <View style={styles.footerSocials}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 6 }}>
          <View style={{ marginRight: 8 }}><FacebookIcon /></View>
          <View style={{ marginRight: 8 }}><TwitterIcon /></View>
          <View style={{ marginRight: 8 }}><LinkedinIcon /></View>
          <View><InstagramIcon /></View>
        </View>
        <Text style={styles.footerSocialHandle}>ratibconsultant</Text>
      </View>
    </View>
    <View style={styles.footerBottom} />
  </View>
);

const PDFDocument = ({ formData }) => {
  if (!formData) return null;

  return (
    <Document>

      {/* ── PAGE 1 ── */}
      <Page size="A4" style={styles.page}>
        <Header includeLogo={formData.includeLogo} />
        <View style={styles.content}>
          <Text style={styles.title1}>استثمر في مشروع قناة إسطنبول</Text>
          <Text style={styles.title2}>تملك أرض في مشروع القرن-قناة إسطنبول {formData.landArea} متر</Text>
          <Text style={styles.subtitle}>
            مشروع القناة و المدينة الجديدة في تركيا يعتبر مشروع العصر بأبعاد كبيرة وصديق للبيئة
          </Text>

          {formData.images?.canalMap ? (
            <Image src={formData.images.canalMap} style={styles.image} />
          ) : (
            <View style={styles.placeholderBox}>
              <Text style={styles.placeholderText}>صورة الخريطة</Text>
            </View>
          )}

          <Text style={styles.paragraph}>
            • مشروع قناة إسطنبول يُعتبر واحدًا من أضخم المشاريع في تاريخ تركيا ويهدف إلى ربط بين بحر الأسود وبحر مرمرة من خلال إنشاء قناة مائية موازية للبوسفور.
          </Text>
          <Text style={styles.paragraph}>
            • يُخطط أيضًا لإنشاء مدينة جديدة على ضفتي القناة تتضمن مجمعات سكنية ومراكز تجارية وبنية تحتية متقدمة لحل مشاكل مثل الازدحام وقلة الإسكان في اسطنبول. تهدف هذه المدينة الجديدة إلى أن تكون نموذجًا في التطور والاستدامة في تركيا.
          </Text>
        </View>
        <Footer />
      </Page>

      {/* ── PAGE 2 ── */}
      <Page size="A4" style={styles.page}>
        <Header includeLogo={false} />
        <View style={styles.content}>
          <Text style={styles.title3}>لماذا تعد المنطقة الاستثمارية الأبرز اسطنبول؟</Text>

          <Text style={styles.paragraph}>
            • القرار الحكومي الصادر في 17 يناير 2022 يُمكن أن يحول الأراضي من استخدام زراعي إلى استخدام سكني. هذا يتيح تنظيم الأماكن بشكل جديد وسهل من خلال مواقع البلدية ووزارة المدن والتخطيط العمراني.
          </Text>
          <Text style={styles.paragraph}>
            • الشركة التركية الحكومية "توكي" قد بدأت ببناء حوالي 28,000 وحدة سكنية وتمديد البنية التحتية في مناطق المدينة الجديدة. هذا سيساهم في تشريع إنشاء مشاريع استثمارية كبيرة في المنطقة.
          </Text>
          <Text style={styles.paragraph}>
            • تم ربط الضفتين بواسطة 6 جسور رئيسية ضخمة، مما يقوي بنية النقل في المنطقة، وتم العمل على الجسر الأول الذي يشكل جزءًا أساسيًا من الطريق السريع كوزي مرمرة والذي يمتد على مسافة 450 كيلومتر من اسطنبول إلى أنقرة، ويتضمن مرورًا عبر مطار اسطنبول الجديد.
          </Text>
          <Text style={styles.paragraph}>
            • تمت تصريحات رسمية متعددة حول مشروع القناة، مع تأكيدات من رئيس الجمهورية حول دور المشروع في تعزيز القوة اللوجستية لتركيا في منطقة جغرافية واسعة. وزير النقل والبنية التحتية أكد استمرار أعمال البنية التحتية للقناة والمدينة الجديدة، مشيرًا إلى أن مشروع المدينة الجديدة قد بدأ وقد ينتهي قبل مشروع القناة.
          </Text>

          {formData.images?.developmentPhoto ? (
            <Image src={formData.images.developmentPhoto} style={[styles.image, { height: 350, marginTop: 20 }]} />
          ) : (
            <View style={[styles.placeholderBox, { height: 350, marginTop: 20 }]}>
              <Text style={styles.placeholderText}>صورة المنطقة</Text>
            </View>
          )}
        </View>
        <Footer />
      </Page>

      {/* ── PAGE 3 ── */}
      <Page size="A4" style={styles.page}>
        <Header includeLogo={false} />
        <View style={styles.content}>
          <View style={styles.table}>
            {[
              ['المدينة', formData.city],
              ['المنطقة', formData.district],
              ['المحلة', formData.neighborhood],
              ['المساحة', `${formData.landArea} متر مربع`],
            ].map(([label, value], i, arr) => (
              <View key={i} style={i === arr.length - 1 ? styles.tableRowLast : styles.tableRow}>
                <Text style={styles.tableLabel}>{label}</Text>
                <Text style={styles.tableValue}>{value || ''}</Text>
              </View>
            ))}
          </View>

          {formData.images?.satelliteMap ? (
            <Image src={formData.images.satelliteMap} style={[styles.image, { height: 300 }]} />
          ) : (
            <View style={[styles.placeholderBox, { height: 300 }]}>
              <Text style={styles.placeholderText}>الخريطة الفضائية</Text>
            </View>
          )}

          <Text style={styles.title3}>مميزات الأرض بعد الفرز</Text>
          <View style={styles.featuresGrid}>
            {(formData.features || []).map((feature, i) => (
              <View key={i} style={styles.featureItem}>
                <Text style={styles.featureIcon}>❖</Text>
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>
        <Footer />
      </Page>

      {/* ── PAGE 4 ── */}
      <Page size="A4" style={styles.page}>
        <Header includeLogo={false} />
        <View style={styles.content}>
          <Text style={styles.title3_p4}>تفاصيل الأرض على تنظيم البلدية بعد الفرز</Text>
          <Text style={styles.title4_p4}>❖ الأرض بعد الفرز {formData.landAreaAfterDivision} متر مربع</Text>
          <View style={styles.table_p4}>
            {[
              ['المحلة', formData.neighborhood],
              ['عدد الطوابق', formData.numberOfFloors],
              ['نسبة الإعمار', formData.constructionRatio],
              ['نوع الإعمار', formData.constructionType],
              ['النسبة المستقطعة', formData.deductionPercentage],
            ].map(([label, value], i, arr) => (
              <View key={i} style={i === arr.length - 1 ? styles.tableRowLast : styles.tableRow}>
                <Text style={styles.tableLabel_p4}>{label}</Text>
                <Text style={styles.tableValue_p4}>{value || ''}</Text>
              </View>
            ))}
          </View>

          <View style={styles.mapsRow}>
            <View style={styles.mapHalf}>
              {formData.images?.zoningMap1 ? (
                <Image src={formData.images.zoningMap1} style={styles.mapImage} />
              ) : (
                <View style={styles.mapPlaceholder}>
                  <Text style={styles.placeholderText}>الخريطة التنظيمية الاولى</Text>
                </View>
              )}
            </View>
            <View style={styles.mapHalf}>
              {formData.images?.zoningMap2 ? (
                <Image src={formData.images.zoningMap2} style={styles.mapImage} />
              ) : (
                <View style={styles.mapPlaceholder}>
                  <Text style={styles.placeholderText}>الخريطة التنظيمية الثانية</Text>
                </View>
              )}
            </View>
          </View>
        </View>
        <Footer />
      </Page>

    </Document>
  );
};

export default PDFDocument;
