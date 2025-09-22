import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" data-testid="link-home">
                <h1 className={`text-2xl font-bold text-primary cursor-pointer ${language === 'kannada' ? 'kannada' : ''}`}>
                  {t("FarmConnect", "ಕೃಷಿ ಸಂಪರ್ಕ")}
                </h1>
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/" data-testid="link-home-nav">
              <Button variant="ghost" className={`text-muted-foreground hover:text-primary transition-colors ${language === 'kannada' ? 'kannada' : ''}`}>
                {t("Home", "ಮುಖ್ಯಪುಟ")}
              </Button>
            </Link>
            <Button 
              onClick={toggleLanguage} 
              className={`bg-primary text-primary-foreground hover:bg-accent transition-colors ${language === 'kannada' ? 'kannada' : ''}`}
              data-testid="button-language-toggle"
            >
              {t("ಕನ್ನಡ", "English")}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
