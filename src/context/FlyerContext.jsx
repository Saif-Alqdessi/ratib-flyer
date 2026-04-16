import React, { createContext, useContext, useState } from 'react';

const FlyerContext = createContext(null);

export const useFlyerContext = () => {
  const context = useContext(FlyerContext);
  if (!context) {
    throw new Error('useFlyerContext must be used within FlyerProvider');
  }
  return context;
};

export const FlyerProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Property Details
    landArea: '461',
    landAreaAfterDivision: '254',
    
    // Location Table
    city: 'İSTANBUL',
    district: 'ARNAVURKÖY',
    neighborhood: 'HACIMAŞLI',
    
    // Features List (6 items)
    features: [
      'طابو مستقل',
      'تقع داخل تنظيم القناة',
      'تقع يمين القناة',
      'قريبة على شارع 55',
      'قريبة من المطار',
      'قريبة من مشروع أمالك كنوت بالقرب من توكي'
    ],
    
    // Zoning Details Table
    numberOfFloors: '4 طوابق',
    constructionRatio: '%50',
    constructionType: 'سكني',
    deductionPercentage: '%45',
    
    // Settings
    includeLogo: true,
    
    // Images (stored as base64)
    images: {
      canalMap: null,
      developmentPhoto: null,
      satelliteMap: null,
      zoningMap1: null,
      zoningMap2: null
    }
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateImage = (imageKey, base64Data) => {
    setFormData(prev => ({
      ...prev,
      images: {
        ...prev.images,
        [imageKey]: base64Data
      }
    }));
  };

  const updateFeature = (index, value) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => 
        i === index ? value : feature
      )
    }));
  };

  return (
    <FlyerContext.Provider value={{ 
      formData, 
      setFormData,
      updateFormData, 
      updateImage, 
      updateFeature 
    }}>
      {children}
    </FlyerContext.Provider>
  );
};
