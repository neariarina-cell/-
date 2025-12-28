
import React from 'react';
import { GeneratedStory, UILanguage } from '../types';
import { TRANSLATIONS } from '../constants';

interface StoryDisplayProps {
  story: GeneratedStory;
  onReset: () => void;
  uiLang: UILanguage;
}

export const StoryDisplay: React.FC<StoryDisplayProps> = ({ story, onReset, uiLang }) => {
  const t = TRANSLATIONS[uiLang];
  
  const downloadStory = () => {
    const element = document.createElement("a");
    const file = new Blob([`${story.title}\n\nSummary: ${story.summary}\n\n${story.content}`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${story.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700 text-xs font-bold uppercase tracking-wider"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          {t.back_btn}
        </button>
        <div className="flex items-center gap-3">
           <button
            onClick={downloadStory}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg border border-slate-700 transition-all text-xs font-bold uppercase tracking-wider"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            {t.download_btn}
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(story.content);
              alert('Copied to clipboard!');
            }}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-purple-900/20 transition-all text-xs font-bold uppercase tracking-wider"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
              <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
            </svg>
            {t.copy_btn}
          </button>
        </div>
      </div>

      <article className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-8 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden">
        <header className="mb-12 text-center border-b border-slate-800 pb-12">
          <div className="inline-block px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-6 border border-amber-500/20">
            {story.metadata.rating} • {story.metadata.genre}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold story-font italic text-white mb-4 leading-tight">
            {story.title}
          </h1>
          <p className="text-lg text-slate-400 font-medium mb-4 italic max-w-2xl mx-auto">
            &ldquo;{story.summary}&rdquo;
          </p>
        </header>

        <div className="story-font text-xl md:text-2xl leading-[1.8] text-slate-300 whitespace-pre-line prose prose-invert max-w-none prose-p:mb-8 selection:bg-amber-500/30">
          {story.content}
        </div>
        
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-4 text-slate-600">
            <div className="h-px w-16 bg-slate-800"></div>
            <div className="text-xl italic story-font">Fin</div>
            <div className="h-px w-16 bg-slate-800"></div>
          </div>
        </div>
      </article>
    </div>
  );
};
