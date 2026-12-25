import React from 'react';

/* Scaled live preview of a print layout.
   The layout renders `pageCount` pages of `pageHeight` each, unscaled. Setting
   the wrapper's height to the scaled total eliminates the CSS transform's
   "ghost height". */
const PreviewPane = ({ children, pageCount = 4, pageHeight = '297mm' }) => {
  return (
    <div className="w-full h-full flex flex-col items-center bg-[#0f1923] overflow-y-auto custom-scrollbar p-4">
      <div
        className="origin-top scale-[0.45] sm:scale-[0.5] md:scale-[0.55] lg:scale-[0.55] xl:scale-[0.6] transition-transform"
        style={{ height: `calc(${pageCount} * ${pageHeight} * 0.6)` }}
      >
        {children}
      </div>
    </div>
  );
};

export default PreviewPane;
