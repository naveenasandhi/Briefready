import { useCallback, useState } from 'react';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import { HomePage } from '@/pages/HomePage';
import { GeneratorPage } from '@/pages/GeneratorPage';
import { ResultsPage } from '@/pages/ResultsPage';
import { emptyBrief } from '@/types/brief';
import type { BriefSectionData } from '@/types/brief';
import { analyzeRequest } from '@/lib/analysis';

type Step = 'home' | 'generator' | 'results';

function App() {
  const [step, setStep] = useState<Step>('home');
  const [request, setRequest] = useState('');
  const [brief, setBrief] = useState<BriefSectionData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startGenerator = useCallback(() => {
    setStep('generator');
    window.scrollTo({ top: 0 });
  }, []);

  const handleGenerate = useCallback(
    async (value: string) => {
      setIsGenerating(true);
      setError(null);
      try {
        const result = await analyzeRequest(value);
        setBrief(result);
        setStep('results');
        window.scrollTo({ top: 0 });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while analyzing the request.',
        );
      } finally {
        setIsGenerating(false);
      }
    },
    [],
  );

  const handleReanalyze = useCallback(
    async (value: string) => {
      const result = await analyzeRequest(value);
      setBrief(result);
    },
    [],
  );

  const handleReset = useCallback(() => {
    setRequest('');
    setBrief(null);
    setError(null);
    setStep('generator');
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
      <SiteHeader />
      <div className="flex-1">
        {step === 'home' && <HomePage onStart={startGenerator} />}

        {step === 'generator' && (
          <GeneratorPage
            request={request}
            onChangeRequest={setRequest}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            error={error}
          />
        )}

        {step === 'results' && brief && (
          <ResultsPage
            originalRequest={request}
            brief={brief}
            onChangeBrief={setBrief}
            onChangeRequest={setRequest}
            onReset={handleReset}
            onReanalyze={handleReanalyze}
          />
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

export default App;
