
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { WriterForm } from './components/WriterForm';
import { StoryDisplay } from './components/StoryDisplay';
import { StoryParameters, GeneratedStory, AppStatus, UILanguage } from './types';
import { generateFanfiction } from './services/geminiService';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [uiLang, setUiLang] = useState<UILanguage>(() => {
    const saved = localStorage.getItem('ficgen_ui_lang');
    return (saved as UILanguage) || 'English';
  });
  
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [story, setStory] = useState<GeneratedStory | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('ficgen_ui_lang', uiLang);
  }, [uiLang]);

  const t = TRANSLATIONS[uiLang];

  const handleGenerate = async (params: StoryParameters) => {
    setStatus(AppStatus.GENERATING);
    setError(null);
    try {
      const generatedStory = await generateFanfiction(params);
      setStory(generatedStory);
      setStatus(AppStatus.SUCCESS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to weave the strings of fate. Please try again.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setStory(null);
    setError(null);
  };

  return (
    <Layout uiLang={uiLang} onLangChange={setUiLang}>
      <div className="max-w-4xl mx-auto w-full">
        {status === AppStatus.IDLE || status === AppStatus.GENERATING ? (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white italic story-font">
                {t.main_heading}<span className="text-amber-500">{t.main_heading_accent}</span>
              </h2>
              <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
                {t.main_subheading}
              </p>
            </div>
            
            <WriterForm 
              onSubmit={handleGenerate} 
              isLoading={status === AppStatus.GENERATING} 
              uiLang={uiLang} 
            />
            
            {status === AppStatus.ERROR && (
              <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl flex items-center gap-3 text-red-400 animate-fade-in">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
               <FeatureCard 
                icon="✨" 
                title={t.feature_1_title} 
                desc={t.feature_1_desc} 
              />
               <FeatureCard 
                icon="🌍" 
                title={t.feature_2_title} 
                desc={t.feature_2_desc} 
              />
               <FeatureCard 
                icon="📜" 
                title={t.feature_3_title} 
                desc={t.feature_3_desc} 
              />
            </div>
          </div>
        ) : story ? (
          <StoryDisplay story={story} onReset={handleReset} uiLang={uiLang} />
        ) : null}
      </div>
    </Layout>
  );
};

const FeatureCard: React.FC<{ icon: string, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-all">
    <div className="text-3xl mb-3">{icon}</div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default App;
