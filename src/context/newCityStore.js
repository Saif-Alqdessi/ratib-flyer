import { createContext, useContext } from 'react';

/* State for the "أراضي المدينة الجديدة" template. Kept apart from FlyerContext
   so the two tabs never share a field by accident; both providers stay mounted,
   so switching tabs loses nothing. Defaults reproduce the Sazlibosna 7010 m²
   brochure the template was rebuilt from. */

const CENTER = { x: 50, y: 50 };

export const NEW_CITY_INITIAL = {
  // Location
  neighborhoodLatin: 'Sazlıbosna',   // page header/footer label
  neighborhood: 'سازلي بوسنا',        // المحلة card
  district: 'أرناؤوط كوي',
  city: 'إسطنبول',
  phase: 'الثالثة',
  landSide: 'يسار القناة',

  // Areas & zoning
  landArea: '7010',
  deductionPercentage: '45',
  constructionType: 'سكني',
  constructionRatio: '1.20',
  numberOfFloors: '6 طوابق',

  // Land features (page 4)
  tapu: 'مستقل',
  views: ['قناة'],
  tokiLocation: 'قريبة من مشروع توكي',

  // Branding: off hides the page-1 logo bar and drops the contact page (6 → 5 pages)
  includeLogo: true,

  // Per-plot uploads (pages 2 and 3). Pages 1, 4 and 5 use fixed images.
  images: {
    beforeMap: null,
    afterMap: null,
  },

  // Drag-to-pan framing for every image on the template, fixed ones included.
  imagePositions: {
    beforeMap: CENTER,
    afterMap: CENTER,
    aerial: CENTER,
    canalMap: CENTER,
    yenisehir: CENTER,
  },
};

export const NewCityContext = createContext(null);

export const useNewCity = () => {
  const ctx = useContext(NewCityContext);
  if (!ctx) throw new Error('useNewCity must be used within NewCityProvider');
  return ctx;
};
