import React from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Download } from 'lucide-react';
import { FlyerProvider, useFlyerContext } from './context/FlyerContext';
import FormPanel from './components/FormPanel';
import PreviewPane from './components/PreviewPane';
import { Button } from './components/ui/button';
import { generateFileName, cn } from './lib/utils';
import html2pdf from 'html2pdf.js';

const AppContent = () => {
  const { formData } = useFlyerContext();
  const [isGenerating, setIsGenerating] = React.useState(false);

  const downloadPDF = async () => {
    try {
      setIsGenerating(true);
      toast.loading('جاري توليد ملف PDF...', { id: 'pdf-gen' });
      
      const element = document.getElementById('flyer-capture-area');
      const filename = generateFileName(formData.neighborhood || 'flyer', formData.landArea || '');
      
      const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      await html2pdf().set(opt).from(element).save();
      
      toast.success('تم تحميل الملف بنجاح!', { id: 'pdf-gen' });
    } catch (error) {
      console.error(error);
      toast.error('حدث خطأ أثناء تحميل الملف.', { id: 'pdf-gen' });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-dash-bg flex flex-col font-inter">
      <Toaster position="top-right" toastOptions={{ className: 'font-cairo rtl-text' }} />
      
      {/* Header */}
      <header className="bg-dash-panel shadow-sm border-b border-dash-border sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <Button 
            size="lg"
            onClick={downloadPDF}
            disabled={isGenerating}
            className="font-bold font-madani shadow-glow transition-all"
          >
            {isGenerating ? 'جاري التحميل...' : 'تحميل PDF'}
            <Download className="ml-2 h-5 w-5" />
          </Button>

          <div className="text-right">
            <h1 className="text-2xl font-black text-brand-teal font-madani tracking-wide">
              مولّد النشرات العقارية
            </h1>
            <p className="text-xs text-dash-muted uppercase tracking-widest mt-1">
              RATIP ALQDEESI REAL ESTATE
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <div className="max-w-[1600px] mx-auto w-full px-6 py-8 grow overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Panel - Live Preview */}
          <div className="lg:col-span-7 xl:col-span-8 overflow-hidden rounded-xl bg-dash-panel border border-dash-border shadow-md">
            <div className="p-4 border-b border-dash-border flex justify-between items-center bg-dash-card">
              <span className="text-xs text-dash-secondary font-semibold font-cairo">Live Preview (A4 Scaled)</span>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>
            <div className="p-6 bg-[#0f1923] h-[calc(100vh-14rem)] overflow-hidden">
               <PreviewPane />
            </div>
          </div>
          
          {/* Right Panel - Form Controls (RTL layout makes form on right visually logical for Arabic) */}
          <div className="lg:col-span-5 xl:col-span-4 h-[calc(100vh-10rem)] overflow-y-auto custom-scrollbar pr-2 pb-10">
             <FormPanel />
          </div>

        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <FlyerProvider>
      <AppContent />
    </FlyerProvider>
  );
}

export default App;
