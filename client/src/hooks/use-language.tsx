import { createContext, useContext, useState, useEffect } from "react";

type Language = "english" | "kannada";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (english: string, kannada: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("english");

  const toggleLanguage = () => {
    setLanguage(prev => prev === "english" ? "kannada" : "english");
  };

  const t = (english: string, kannada: string) => {
    return language === "english" ? english : kannada;
  };

  useEffect(() => {
    // Save language preference to localStorage
    localStorage.setItem("farmconnect_language", language);
  }, [language]);

  useEffect(() => {
    // Load language preference from localStorage
    const savedLanguage = localStorage.getItem("farmconnect_language") as Language;
    if (savedLanguage && (savedLanguage === "english" || savedLanguage === "kannada")) {
      setLanguage(savedLanguage);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
