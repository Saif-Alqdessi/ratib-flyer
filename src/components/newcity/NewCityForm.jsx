import React from 'react';
import { useNewCity } from '../../context/newCityStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ChoiceChips } from '../ui/choice-chips';
import { Switch } from '../ui/switch';
import ImageUploader from '../ImageUploader';
import {
  PHASES, LAND_SIDES, TAPU_OPTIONS, VIEW_OPTIONS, TOKI_OPTIONS, DISTRICTS, NEIGHBORHOODS,
  netArea, groupThousands,
} from './options';

const OTHER = 'أخرى';

const SELECT_CLASS =
  'flex h-10 w-full rounded-md border border-dash-border bg-[#1e2330] px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal';

const Section = ({ title, children }) => (
  <Card>
    <CardHeader>
      <div className="flex items-center gap-2 justify-end">
        <CardTitle>{title}</CardTitle>
        <div className="section-accent" />
      </div>
    </CardHeader>
    <CardContent className="space-y-4">{children}</CardContent>
  </Card>
);

const Field = ({ label, children, className }) => (
  <div className={className}>
    <Label rtl>{label}</Label>
    {children}
  </div>
);

const TextField = ({ label, field, className, ...rest }) => {
  const { data, update } = useNewCity();
  return (
    <Field label={label} className={className}>
      <Input rtl value={data[field]} onChange={(e) => update(field, e.target.value)} {...rest} />
    </Field>
  );
};

/* Dropdown with an "أخرى" escape hatch that swaps in a free-text input. */
const SelectOrOther = ({ value, options, onPick, onType, placeholder, ltr = false }) => {
  const known = options.includes(value);
  return (
    <div className="space-y-2">
      <select
        dir="rtl"
        className={SELECT_CLASS}
        value={known ? value : OTHER}
        onChange={(e) => onPick(e.target.value)}
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
        <option value={OTHER}>{OTHER}</option>
      </select>
      {!known && (
        <Input
          rtl={!ltr}
          placeholder={placeholder}
          value={value === OTHER ? '' : value}
          onChange={(e) => onType(e.target.value)}
        />
      )}
    </div>
  );
};

const NewCityForm = () => {
  const { data, update, updateMany, updateImage } = useNewCity();
  const latinNames = NEIGHBORHOODS.map((n) => n.latin);

  /* Picking a known neighbourhood fills its Arabic name too; "أخرى" clears the
     Latin name and leaves the Arabic one for the user to type. */
  const pickNeighborhood = (latin) => {
    const hit = NEIGHBORHOODS.find((n) => n.latin === latin);
    updateMany(hit ? { neighborhoodLatin: hit.latin, neighborhood: hit.ar } : { neighborhoodLatin: '' });
  };

  const net = netArea(data.landArea, data.deductionPercentage);

  return (
    <div className="space-y-6">
      <Section title="موقع الأرض">
        <div className="grid grid-cols-2 gap-4">
          <Field label="المحلة (بالتركي — رأس الصفحات)">
            <SelectOrOther
              value={data.neighborhoodLatin}
              options={latinNames}
              onPick={pickNeighborhood}
              onType={(v) => update('neighborhoodLatin', v)}
              placeholder="مثال: Sazlıbosna"
              ltr
            />
          </Field>
          <TextField label="المحلة (بالعربي)" field="neighborhood" />
          <Field label="المنطقة">
            <SelectOrOther
              value={data.district}
              options={DISTRICTS}
              onPick={(v) => update('district', v === OTHER ? '' : v)}
              onType={(v) => update('district', v)}
              placeholder="أدخل اسم المنطقة..."
            />
          </Field>
          <TextField label="المدينة" field="city" />
        </div>
        <Field label="المرحلة">
          <ChoiceChips label="المرحلة" options={PHASES} value={data.phase} onChange={(v) => update('phase', v)} />
        </Field>
        <Field label="موقع الأرض">
          <ChoiceChips label="موقع الأرض" options={LAND_SIDES} value={data.landSide} onChange={(v) => update('landSide', v)} />
        </Field>
        <ImageUploader
          label="خريطة الأرض قبل التنظيم (الصفحة الثانية)"
          imageKey="beforeMap"
          currentImage={data.images.beforeMap}
          onImageUpdate={updateImage}
        />
      </Section>

      <Section title="بيانات التوزيع">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="مساحة الأرض (م²)" field="landArea" type="number" min="0" />
          <TextField label="نسبة الاقتطاع (%)" field="deductionPercentage" />
          <Field label="صافي مساحة الأرض (م²) — محسوبة" className="col-span-2">
            <Input rtl value={groupThousands(net)} readOnly className="cursor-not-allowed text-dash-secondary" />
          </Field>
          <TextField label="نوع الإعمار" field="constructionType" />
          <TextField label="نسبة الإعمار" field="constructionRatio" />
          <TextField label="عدد الطوابق" field="numberOfFloors" className="col-span-2" />
        </div>
        <ImageUploader
          label="خريطة الأرض بعد التنظيم (الصفحة الثالثة)"
          imageKey="afterMap"
          currentImage={data.images.afterMap}
          onImageUpdate={updateImage}
        />
      </Section>

      <Section title="مميزات الأرض">
        <Field label="الطابو">
          <ChoiceChips label="الطابو" options={TAPU_OPTIONS} value={data.tapu} onChange={(v) => update('tapu', v)} />
        </Field>
        <Field label="الإطلالة (يمكن اختيار أكثر من خيار)">
          <ChoiceChips
            label="الإطلالة"
            multiple
            options={VIEW_OPTIONS.map((o) => o.value)}
            value={data.views}
            onChange={(v) => update('views', v)}
          />
        </Field>
        <Field label="الموقع بالنسبة لتوكي">
          <ChoiceChips label="الموقع بالنسبة لتوكي" options={TOKI_OPTIONS} value={data.tokiLocation} onChange={(v) => update('tokiLocation', v)} />
        </Field>
      </Section>

      <Section title="إعدادات التصدير">
        <div className="flex items-center justify-between gap-4 p-4 bg-dash-input rounded-md">
          <Switch
            checked={data.includeLogo}
            onCheckedChange={(checked) => update('includeLogo', checked)}
            aria-label="الشعار وصفحة التواصل"
          />
          <div className="text-right" dir="rtl">
            <Label className="mb-1" rtl>الشعار وصفحة التواصل</Label>
            <p className="text-xs text-dash-muted font-cairo leading-relaxed">
              {data.includeLogo
                ? 'النشرة 6 صفحات مع الشعار وصفحة التواصل.'
                : 'بدون شعار: يختفي شريط الشعار من الصفحة الأولى وتُحذف صفحة التواصل (5 صفحات).'}
            </p>
          </div>
        </div>
      </Section>

      <p className="text-xs text-dash-secondary text-right font-cairo leading-relaxed px-1" dir="rtl">
        صور الصفحات الأولى والرابعة والخامسة ونصوص الصفحة الأولى وبيانات التواصل ثابتة في هذا القالب.
        يمكنك سحب أي صورة في المعاينة لتعديل تأطيرها.
      </p>
    </div>
  );
};

export default NewCityForm;
