import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import { Button } from './ui/button';

export const ImageUploader = ({ label, imageKey, currentImage, onImageUpdate }) => {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onImageUpdate(imageKey, reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, [imageKey, onImageUpdate]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg'] },
    multiple: false,
    noClick: !!currentImage // Disable root click when image exists so buttons handle it cleanly
  });

  const removeImage = (e) => {
    e.stopPropagation();
    onImageUpdate(imageKey, null);
  };

  return (
    <div className="space-y-2 mb-4">
      <label className="text-sm font-semibold text-dash-secondary mb-2 block font-cairo text-right" dir="rtl">
        {label}
      </label>
      
      {currentImage ? (
        <div 
          {...getRootProps()}
          className="relative group rounded-lg overflow-hidden border border-dash-border cursor-pointer"
        >
          <input {...getInputProps()} />
          <img 
            src={currentImage} 
            alt={label} 
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 w-full bg-black/70 p-2 flex flex-row-reverse items-center justify-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              className="font-cairo"
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
            >
              <Upload className="h-4 w-4 ml-2" />
              تغيير الصورة
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="font-cairo"
              onClick={(e) => {
                e.stopPropagation();
                removeImage(e);
              }}
            >
              <X className="h-4 w-4 ml-2" />
              إزالة
            </Button>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`dropzone flex flex-col items-center justify-center ${isDragActive ? 'active' : ''}`}
        >
          <input {...getInputProps()} />
          <Upload className="h-8 w-8 text-dash-muted mb-2" />
          <p className="text-sm text-dash-secondary font-cairo" dir="rtl">
            {isDragActive ? 'أفلت الصورة هنا...' : 'اسحب وأفلت أو انقر للرفع'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
