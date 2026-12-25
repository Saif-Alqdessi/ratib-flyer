import React, { useCallback, useMemo, useState } from 'react';
import { NewCityContext, NEW_CITY_INITIAL } from './newCityStore';

const NewCityProvider = ({ children }) => {
  const [data, setData] = useState(NEW_CITY_INITIAL);

  const update = useCallback((field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  }, []);

  /* Several fields at once — picking a neighbourhood fills its Latin and Arabic
     names together. */
  const updateMany = useCallback((patch) => {
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateImage = useCallback((key, dataUrl) => {
    setData((prev) => ({
      ...prev,
      images: { ...prev.images, [key]: dataUrl },
      // A new image gets fresh framing, never the previous image's offset.
      imagePositions: { ...prev.imagePositions, [key]: { x: 50, y: 50 } },
    }));
  }, []);

  const updateImagePosition = useCallback((key, position) => {
    setData((prev) => ({
      ...prev,
      imagePositions: { ...prev.imagePositions, [key]: position },
    }));
  }, []);

  const value = useMemo(
    () => ({ data, update, updateMany, updateImage, updateImagePosition }),
    [data, update, updateMany, updateImage, updateImagePosition],
  );

  return <NewCityContext.Provider value={value}>{children}</NewCityContext.Provider>;
};

export default NewCityProvider;
