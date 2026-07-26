import React from 'react';
import PrintLayout from './PrintLayout';

const PreviewPane = () => {
  return (
    <div className="w-full h-full flex flex-col items-center bg-[#0f1923] overflow-y-auto custom-scrollbar p-4">
      {/* 
        Scaled A4 container:
        PrintLayout renders 4 A4 pages (210mm x 297mm each = 1188mm total unscaled height).
        Setting height to match the scaled height eliminates the CSS transform "ghost height".
      */}
      <div 
        className="origin-top scale-[0.45] sm:scale-[0.5] md:scale-[0.55] lg:scale-[0.55] xl:scale-[0.6] transition-transform"
        style={{ height: 'calc(4 * 297mm * 0.6)' }}
      >
        <PrintLayout />
      </div>
    </div>
  );
};

export default PreviewPane;
