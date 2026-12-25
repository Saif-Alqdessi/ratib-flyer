import React, { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Toaster } from 'react-hot-toast';
import { Printer } from 'lucide-react';
import { FlyerProvider } from './context/FlyerContext';
import NewCityProvider from './context/NewCityProvider';
import { useNewCity } from './context/newCityStore';
import FormPanel from './components/FormPanel';
import PreviewPane from './components/PreviewPane';
import PrintLayout from './components/PrintLayout';
import NewCityForm from './components/newcity/NewCityForm';
import NewCityLayout, { PAGE_H, PAGE_W } from './components/newcity/NewCityLayout';
import { pageCount, pdfTitle } from './components/newcity/options';
import { Button } from './components/ui/button';
import { cn } from './lib/utils';

/* Each tab is one brochure template: its own form, its own layout, its own
   print page size. Both context providers stay mounted above the tabs, so
   switching tabs never loses what was typed or uploaded. */
const TEMPLATES = [
  { id: 'classic', label: 'النشرة الكلاسيكية', meta: 'A4 · 4 صفحات' },
  { id: 'newcity', label: 'أراضي المدينة الجديدة', meta: null }, // page count follows the branding switch
];

/* index.css sets A4 for print. The new-city template is 768×1024, so its tab
   overrides @page; this <style> comes after index.css, so it wins the cascade. */
const NEW_CITY_PAGE_CSS = `@media print { @page { size: ${PAGE_W}px ${PAGE_H}px; margin: 0; } }`;

const Workspace = ({ preview, form }) => (
  <div className="h-full flex flex-col lg:flex-row overflow-hidden w-full max-w-[1600px] mx-auto px-6 py-4 gap-6">
    {/* Live preview (scaled pages) */}
    <div className="flex-1 h-full overflow-hidden flex flex-col rounded-xl bg-dash-panel border border-dash-border shadow-md">
      <div className="p-3 px-4 border-b border-dash-border flex justify-between items-center bg-dash-card shrink-0">
        <span className="text-xs text-dash-secondary font-semibold font-cairo">Live Preview (Print Synced)</span>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
      </div>
      <div className="flex-1 bg-[#0f1923] overflow-hidden">{preview}</div>
    </div>

    {/* Form controls */}
    <div className="w-full lg:w-[400px] xl:w-[480px] h-full overflow-y-auto custom-scrollbar pr-2 pb-6 shrink-0">
      {form}
    </div>
  </div>
);

const AppContent = () => {
  const [template, setTemplate] = useState('classic');
  const { data: newCity } = useNewCity();

  const handlePrint = () => {
    // "Save as PDF" proposes document.title as the filename.
    const previous = document.title;
    if (template === 'newcity') document.title = pdfTitle(newCity);
    window.print();
    document.title = previous;
  };

  return (
    <>
      {/* ── App UI: hidden during print, strictly locked to 100vh viewport ── */}
      <Tabs.Root
        value={template}
        onValueChange={setTemplate}
        dir="rtl"
        className="print:hidden w-full h-full flex flex-col overflow-hidden bg-[#0f1923] font-['Cairo']"
      >
        <Toaster position="top-right" toastOptions={{ className: 'font-cairo rtl-text' }} />

        {/* Top Header Navbar */}
        <header className="bg-dash-panel shadow-sm border-b border-dash-border shrink-0 z-10">
          <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center gap-6">
            <Button
              size="lg"
              onClick={handlePrint}
              className="font-bold font-madani shadow-glow transition-all shrink-0"
            >
              طباعة / تحميل PDF
              <Printer className="ml-2 h-5 w-5" />
            </Button>

            <Tabs.List aria-label="قالب النشرة" className="flex items-center gap-1 p-1 rounded-lg bg-dash-input border border-dash-border">
              {TEMPLATES.map((t) => (
                <Tabs.Trigger
                  key={t.id}
                  value={t.id}
                  className={cn(
                    'flex flex-col items-center px-4 py-1.5 rounded-md font-madani transition-colors',
                    'text-dash-secondary hover:text-dash-primary',
                    'data-[state=active]:bg-dash-card data-[state=active]:text-dash-primary data-[state=active]:shadow-sm',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal'
                  )}
                >
                  <span className="text-sm font-bold leading-tight">{t.label}</span>
                  <span className="text-[10px] text-dash-secondary leading-tight mt-0.5">{t.meta ?? `${pageCount(newCity)} صفحات`}</span>
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <div className="text-right shrink-0">
              <h1 className="text-2xl font-black text-brand-teal font-madani tracking-wide">
                مولّد النشرات العقارية
              </h1>
              <p className="text-xs text-dash-muted uppercase tracking-widest mt-1">
                RATIP ALQDEESI REAL ESTATE
              </p>
            </div>
          </div>
        </header>

        <Tabs.Content value="classic" className="flex-1 min-h-0 focus-visible:outline-none">
          <Workspace
            preview={<PreviewPane><PrintLayout /></PreviewPane>}
            form={<FormPanel />}
          />
        </Tabs.Content>

        <Tabs.Content value="newcity" className="flex-1 min-h-0 focus-visible:outline-none">
          <Workspace
            preview={
              <PreviewPane pageCount={pageCount(newCity)} pageHeight={`${PAGE_H}px`}>
                <NewCityLayout />
              </PreviewPane>
            }
            form={<NewCityForm />}
          />
        </Tabs.Content>
      </Tabs.Root>

      {/* ── Print Layout: hidden on screen, visible on print — active template only ── */}
      <div className="hidden print:block print:w-auto print:h-auto print:overflow-visible">
        {template === 'classic' ? <PrintLayout /> : <NewCityLayout />}
      </div>
      {template === 'newcity' && <style>{NEW_CITY_PAGE_CSS}</style>}
    </>
  );
};

function App() {
  return (
    <FlyerProvider>
      <NewCityProvider>
        <AppContent />
      </NewCityProvider>
    </FlyerProvider>
  );
}

export default App;
