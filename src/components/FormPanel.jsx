import React from 'react';
import { useFlyerContext } from '../context/FlyerContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import ImageUploader from './ImageUploader';

const FormPanel = () => {
  const { formData, updateFormData, updateFeature, updateImage } = useFlyerContext();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 justify-end">
            <CardTitle>معلومات الأرض الرئيسية</CardTitle>
            <div className="section-accent" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label rtl>اسم المشروع</Label>
              <Input
                rtl
                value="قناة إسطنبول"
                disabled
              />
            </div>
            <div>
              <Label rtl>مساحة الأرض (متر مربع)</Label>
              <Input
                rtl
                type="number"
                value={formData.landArea}
                onChange={(e) => updateFormData('landArea', e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label rtl>المساحة بعد الفرز (متر مربع)</Label>
            <Input
              rtl
              type="number"
              value={formData.landAreaAfterDivision}
              onChange={(e) => updateFormData('landAreaAfterDivision', e.target.value)}
            />
          </div>
          <ImageUploader
            label="خريطة القناة الرئيسية (الصفحة الأولى)"
            imageKey="canalMap"
            currentImage={formData.images.canalMap}
            onImageUpdate={updateImage}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 justify-end">
            <CardTitle>تفاصيل الموقع</CardTitle>
            <div className="section-accent" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label rtl>المنطقة</Label>
              <Input
                rtl
                value={formData.district}
                onChange={(e) => updateFormData('district', e.target.value)}
              />
            </div>
            <div>
              <Label rtl>المدينة</Label>
              <Input
                rtl
                value={formData.city}
                onChange={(e) => updateFormData('city', e.target.value)}
              />
            </div>
            <div>
              <Label rtl>المساحة (متر مربع)</Label>
              <Input
                rtl
                value={formData.landArea}
                disabled
              />
            </div>
            <div>
              <Label rtl>المحلة</Label>
              <Input
                rtl
                value={formData.neighborhood}
                onChange={(e) => updateFormData('neighborhood', e.target.value)}
              />
            </div>
          </div>
          <ImageUploader
            label="صورة التطورات / المنطقة (الصفحة الثانية)"
            imageKey="developmentPhoto"
            currentImage={formData.images.developmentPhoto}
            onImageUpdate={updateImage}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 justify-end">
            <CardTitle>مميزات الأرض بعد الفرز</CardTitle>
            <div className="section-accent" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.features.map((feature, index) => (
            <div key={index}>
              <Label rtl>الميزة {index + 1}</Label>
              <Input
                rtl
                value={feature}
                onChange={(e) => updateFeature(index, e.target.value)}
              />
            </div>
          ))}
          <ImageUploader
            label="الخريطة الفضائية للموقع (الصفحة الثالثة)"
            imageKey="satelliteMap"
            currentImage={formData.images.satelliteMap}
            onImageUpdate={updateImage}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 justify-end">
            <CardTitle>تفاصيل تنظيم البلدية</CardTitle>
            <div className="section-accent" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label rtl>عدد الطوابق</Label>
              <Input
                rtl
                value={formData.numberOfFloors}
                onChange={(e) => updateFormData('numberOfFloors', e.target.value)}
              />
            </div>
            <div>
              <Label rtl>المحلة</Label>
              <Input
                rtl
                value={formData.neighborhood}
                disabled
              />
            </div>
            <div>
              <Label rtl>نوع الإعمار</Label>
              <Input
                rtl
                value={formData.constructionType}
                onChange={(e) => updateFormData('constructionType', e.target.value)}
              />
            </div>
            <div>
              <Label rtl>نسبة الإعمار</Label>
              <Input
                rtl
                value={formData.constructionRatio}
                onChange={(e) => updateFormData('constructionRatio', e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <Label rtl>النسبة المستقطعة</Label>
              <Input
                rtl
                value={formData.deductionPercentage}
                onChange={(e) => updateFormData('deductionPercentage', e.target.value)}
              />
            </div>
          </div>
          <ImageUploader
            label="الخريطة التنظيمية 1 (الصفحة الرابعة)"
            imageKey="zoningMap1"
            currentImage={formData.images.zoningMap1}
            onImageUpdate={updateImage}
          />
          <ImageUploader
            label="الخريطة التنظيمية 2 (الصفحة الرابعة)"
            imageKey="zoningMap2"
            currentImage={formData.images.zoningMap2}
            onImageUpdate={updateImage}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 justify-end">
            <CardTitle>إعدادات التصدير</CardTitle>
            <div className="section-accent" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-dash-input rounded-md">
            <Switch
              checked={formData.includeLogo}
              onCheckedChange={(checked) => updateFormData('includeLogo', checked)}
            />
            <Label className="mb-0" rtl>شعار الشركة (اللوجو)</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormPanel;
