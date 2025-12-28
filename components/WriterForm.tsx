
import React, { useState } from 'react';
import { StoryParameters, Rating, UILanguage, IntensityLevel } from '../types';
import { RATINGS, GENRES, LENGTHS, LANGUAGES, TRANSLATIONS, STYLE_PRESETS, INTENSITY_LEVELS } from '../constants';

interface WriterFormProps {
  onSubmit: (params: StoryParameters) => void;
  isLoading: boolean;
  uiLang: UILanguage;
}

export const WriterForm: React.FC<WriterFormProps> = ({ onSubmit, isLoading, uiLang }) => {
  const t = TRANSLATIONS[uiLang];
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [params, setParams] = useState<StoryParameters>({
    fandom: '',
    characters: '',
    genre: 'Romance',
    rating: 'Teen',
    length: 'Medium',
    prompt: '',
    language: uiLang,
    negativePrompt: '',
    styleInfluence: '',
    adultContentIntensity: 'Moderate'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingSelect = (rating: Rating) => {
    setParams(prev => ({ ...prev, rating }));
  };

  const handleIntensitySelect = (intensity: IntensityLevel) => {
    setParams(prev => ({ ...prev, adultContentIntensity: intensity }));
  };

  const handlePresetStyle = (style: string) => {
    setParams(prev => ({ ...prev, styleInfluence: style }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(params);
  };

  const isMature = params.rating === 'Mature' || params.rating === 'Explicit';

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-6 md:p-10 rounded-3xl shadow-2xl space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Fandom & Characters */}
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 012.5 2.5V14" />
              </svg>
              {t.fandom_label}
            </label>
            <input
              type="text"
              name="fandom"
              placeholder={t.fandom_placeholder}
              value={params.fandom}
              onChange={handleChange}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-amber-500/50 outline-none transition-all placeholder:text-slate-600 text-slate-200"
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              {t.characters_label}
            </label>
            <input
              type="text"
              name="characters"
              placeholder={t.characters_placeholder}
              value={params.characters}
              onChange={handleChange}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-amber-500/50 outline-none transition-all placeholder:text-slate-600 text-slate-200"
            />
          </div>
        </div>

        {/* Core Settings */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">{t.genre_label}</label>
              <select
                name="genre"
                value={params.genre}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-4 focus:ring-2 focus:ring-purple-500 outline-none cursor-pointer text-slate-200 appearance-none"
              >
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">{t.lang_label}</label>
              <select
                name="language"
                value={params.language}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-4 focus:ring-2 focus:ring-purple-500 outline-none cursor-pointer text-slate-200 appearance-none"
              >
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">{t.length_label}</label>
            <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700">
              {LENGTHS.map(l => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setParams(prev => ({ ...prev, length: l as any }))}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                    params.length === l ? 'bg-amber-600 text-white shadow-xl shadow-amber-900/20' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ratings */}
      <div className="space-y-4">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest text-center">{t.rating_label}</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {RATINGS.map(r => (
            <button
              key={r}
              type="button"
              onClick={() => handleRatingSelect(r)}
              className={`group relative overflow-hidden px-4 py-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                params.rating === r 
                  ? 'border-purple-500 bg-purple-500/10 text-white shadow-2xl shadow-purple-900/20' 
                  : 'border-slate-800 bg-slate-800/30 text-slate-500 hover:border-slate-700'
              }`}
            >
              <span className={`text-sm font-black tracking-tighter ${params.rating === r ? 'text-purple-400' : ''}`}>{r}</span>
              <span className="text-[9px] uppercase font-bold opacity-60">
                {r === 'Explicit' ? '18+' : r === 'Mature' ? 'Mature' : r === 'Teen' ? 'Teen' : 'Safe'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Adult Intensity - Dynamic based on rating */}
      {isMature && (
        <div className="space-y-4 p-6 bg-amber-500/5 rounded-3xl border border-amber-500/10 animate-fade-in">
          <label className="block text-xs font-bold text-amber-500/70 uppercase tracking-widest text-center">
            {t.intensity_label}
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {INTENSITY_LEVELS.map(level => (
              <button
                key={level}
                type="button"
                onClick={() => handleIntensitySelect(level)}
                className={`px-3 py-4 rounded-xl border text-[10px] font-bold uppercase transition-all flex flex-col items-center gap-1 ${
                  params.adultContentIntensity === level
                    ? 'bg-amber-600 border-amber-500 text-white shadow-lg'
                    : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-slate-600'
                }`}
              >
                <span>{level}</span>
                <span className="opacity-50 font-normal normal-case">{t[`intensity_${level}`]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Prompt */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">{t.prompt_label}</label>
        <textarea
          name="prompt"
          placeholder={t.prompt_placeholder}
          value={params.prompt}
          onChange={handleChange}
          rows={5}
          className="w-full bg-slate-800/80 border border-slate-700 rounded-3xl px-6 py-5 focus:ring-2 focus:ring-amber-500/50 outline-none transition-all placeholder:text-slate-600 resize-none text-slate-200 text-lg story-font"
        />
      </div>

      {/* Advanced Toggle */}
      <div className="pt-4 border-t border-slate-800/50">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          {t.advanced_toggle}
        </button>

        {showAdvanced && (
          <div className="mt-8 space-y-8 animate-fade-in p-6 bg-slate-800/20 rounded-3xl border border-slate-800/50">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-3 uppercase tracking-widest">{t.style_label}</label>
              <div className="flex flex-wrap gap-2 mb-4">
                {STYLE_PRESETS.map(style => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => handlePresetStyle(style)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tight transition-all border ${
                      params.styleInfluence === style 
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400' 
                        : 'border-slate-700 text-slate-500 hover:border-slate-500'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
              <input
                type="text"
                name="styleInfluence"
                placeholder={t.style_placeholder}
                value={params.styleInfluence}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 focus:ring-1 focus:ring-amber-500 outline-none transition-all text-sm text-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">{t.negative_label}</label>
              <textarea
                name="negativePrompt"
                placeholder={t.negative_placeholder}
                value={params.negativePrompt}
                onChange={handleChange}
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 focus:ring-1 focus:ring-red-500/50 outline-none transition-all text-sm text-slate-300 resize-none"
              />
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="group relative w-full overflow-hidden bg-slate-950 text-white font-black py-6 rounded-3xl shadow-2xl transform transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-xl uppercase tracking-[0.2em]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 via-amber-600/80 to-purple-600/80 group-hover:opacity-100 opacity-80 transition-opacity"></div>
        <div className="relative flex items-center justify-center gap-4">
          {isLoading ? (
            <>
              <svg className="animate-spin h-7 w-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{t.generating_btn}</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-125 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span>{t.submit_btn}</span>
            </>
          )}
        </div>
      </button>
    </form>
  );
};
