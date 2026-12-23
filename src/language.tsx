import React, { createContext, useContext, useEffect, useState } from 'react';

type Lang = 'en' | 'si';

const KEY = 'invitation-language';
const saved = (): Lang => {
  try { return localStorage.getItem(KEY) === 'si' ? 'si' : 'en'; } catch { return 'en'; }
};

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'en', setLang: () => {} });

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(saved);
  useEffect(() => {
    document.documentElement.lang = lang; // also switches the fonts, see language.css
    try { localStorage.setItem(KEY, lang); } catch { /* private browsing */ }
  }, [lang]);
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
};

/* t(english, sinhala) picks the text for the chosen language */
export const useLanguage = () => {
  const { lang, setLang } = useContext(LanguageContext);
  const t = <T,>(en: T, si: T): T => (lang === 'si' ? si : en);
  return { lang, setLang, t };
};

export const LanguageSwitch: React.FC = () => {
  const { lang, setLang } = useLanguage();
  return (
    <div className="lang-switch" role="group" aria-label="Language / භාෂාව">
      <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
      <button type="button" lang="si" aria-pressed={lang === 'si'} onClick={() => setLang('si')}>සිංහල</button>
    </div>
  );
};
