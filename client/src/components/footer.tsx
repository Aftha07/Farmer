import { useLanguage } from "@/hooks/use-language";

export function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className={`text-muted-foreground ${language === 'kannada' ? 'kannada' : ''}`}>
            {t(
              "© 2024 FarmConnect. Connecting farmers with buyers across India.",
              "© 2024 ಕೃಷಿ ಸಂಪರ್ಕ. ಭಾರತದಾದ್ಯಂತ ರೈತರನ್ನು ಖರೀದಿದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದೆ."
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
