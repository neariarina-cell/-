
import React from 'react';
import { UILanguage } from '../types';
import { TRANSLATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  uiLang: UILanguage;
  onLangChange: (lang: UILanguage) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, uiLang, onLangChange }) => {
  const t = TRANSLATIONS[uiLang];

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 bg-[#0f172a] text-slate-200">
      <header className="w-full max-w-5xl mb-12 flex justify-between items-center border-b border-slate-700/50 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-purple-600 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">FicGen AI</h1>
            <p className="text-sm text-slate-400 font-medium tracking-wide uppercase">{t.subtitle}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <select 
              value={uiLang}
              onChange={(e) => onLangChange(e.target.value as UILanguage)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-300 outline-none hover:border-slate-500 transition-all cursor-pointer appearance-none pr-8"
            >
              <option value="English">EN</option>
              <option value="Russian">RU</option>
              <option value="Ukrainian">UA</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
               </svg>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all border border-slate-700 text-xs font-bold uppercase tracking-wider">Settings</a>
          </nav>
        </div>
      </header>
      <main className="w-full max-w-5xl flex-grow">
        {children}
      </main>
      <footer className="mt-12 w-full max-w-5xl border-t border-slate-800 pt-6 text-center text-slate-500 text-sm italic">
        &copy; {new Date().getFullYear()} FicGen AI. Powered by Gemini 3 Pro. <span className="text-amber-500/50">"Vukhahaha!"</span>
      </footer>
    </div>
  );
};
