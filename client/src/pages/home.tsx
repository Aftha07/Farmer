import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CropCard } from "@/components/crop-card";
import { useLanguage } from "@/hooks/use-language";
import type { Crop } from "@shared/schema";

export default function Home() {
  const { language, t } = useLanguage();

  const { data: crops, isLoading } = useQuery<Crop[]>({
    queryKey: ["/api/crops"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold text-foreground mb-4 ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-hero-title">
            {t(
              "Find Buyers for Your Crops",
              "ನಿಮ್ಮ ಬೆಳೆಗಳಿಗೆ ಖರೀದಿದಾರರನ್ನು ಹುಡುಕಿ"
            )}
          </h2>
          <p className={`text-lg text-muted-foreground max-w-3xl mx-auto ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-hero-description">
            {t(
              "Connect directly with buyers in your area. Click on any crop below to see available buyers and their contact information.",
              "ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿನ ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ. ಲಭ್ಯವಿರುವ ಖರೀದಿದಾರರು ಮತ್ತು ಅವರ ಸಂಪರ್ಕ ಮಾಹಿತಿಯನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ಬೆಳೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="grid-crops">
          {crops?.map((crop) => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
