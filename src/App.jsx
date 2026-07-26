import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Printer } from 'lucide-react';
import { FlyerProvider } from './context/FlyerContext';
import FormPanel from './components/FormPanel';
import PreviewPane from './components/PreviewPane';
import PrintLayout from './components/PrintLayout';
import { Button } from './components/ui/button';

const AppContent = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* ── App UI: hidden during print, strictly locked to 100vh viewport ── */}
      <div className="print:hidden w-full h-full flex flex-col overflow-hidden bg-[#0f1923] font-['Cairo']">
        <Toaster position="top-right" toastOptions={{ className: 'font-cairo rtl-text' }} />

        {/* Top Header Navbar */}
        <header className="bg-dash-panel shadow-sm border-b border-dash-border shrink-0 z-10">
          <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
            <Button
              size="lg"
              onClick={handlePrint}
              className="font-bold font-madani shadow-glow transition-all"
            >
              طباعة / تحميل PDF
              <Printer className="ml-2 h-5 w-5" />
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

        {/* Main Workspace: 2 independent scrollable columns constrained within viewport */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden w-full max-w-[1600px] mx-auto px-6 py-4 gap-6">

          {/* Left Column: Live Preview (Scaled A4) */}
          <div className="flex-1 h-full overflow-hidden flex flex-col rounded-xl bg-dash-panel border border-dash-border shadow-md">
            <div className="p-3 px-4 border-b border-dash-border flex justify-between items-center bg-dash-card shrink-0">
              <span className="text-xs text-dash-secondary font-semibold font-cairo">Live Preview (A4 Synced)</span>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
            </div>
            <div className="flex-1 bg-[#0f1923] overflow-hidden">
              <PreviewPane />
            </div>
          </div>

          {/* Right Column: Form Controls */}
          <div className="w-full lg:w-[400px] xl:w-[480px] h-full overflow-y-auto custom-scrollbar pr-2 pb-6 shrink-0">
            <FormPanel />
          </div>

        </div>
      </div>

      {/* ── Print Layout: hidden on screen, visible on print ── */}
      <div className="hidden print:block print:w-auto print:h-auto print:overflow-visible">
        <PrintLayout />
      </div>
    </>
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
