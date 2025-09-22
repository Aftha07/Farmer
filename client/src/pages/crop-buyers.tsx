import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BuyerCard } from "@/components/buyer-card";
import { useLanguage } from "@/hooks/use-language";
import type { Crop, Buyer } from "@shared/schema";

export default function CropBuyers() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();

  const { data: crop, isLoading: cropLoading } = useQuery<Crop>({
    queryKey: ["/api/crops", id],
  });

  const { data: buyers, isLoading: buyersLoading } = useQuery<Buyer[]>({
    queryKey: ["/api/crops", id, "buyers"],
  });

  const isLoading = cropLoading || buyersLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!crop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-muted-foreground">Crop not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" data-testid="link-back-to-crops">
            <Button 
              variant="secondary" 
              className={`mb-4 ${language === 'kannada' ? 'kannada' : ''}`}
              data-testid="button-back-to-crops"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("← Back to Crops", "← ಬೆಳೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ")}
            </Button>
          </Link>
          
          <h2 className={`text-3xl font-bold text-foreground mb-4 ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-crop-title">
            {crop.name[language]}
          </h2>
          
          <p className={`text-muted-foreground mb-8 ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-buyers-description">
            {t(
              "Available buyers for this crop:",
              "ಈ ಬೆಳೆಗೆ ಲಭ್ಯವಿರುವ ಖರೀದಿದಾರರು:"
            )}
          </p>
        </div>

        {buyers && buyers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="grid-buyers">
            {buyers.map((buyer) => (
              <BuyerCard key={buyer.id} buyer={buyer} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className={`text-lg text-muted-foreground ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-no-buyers">
              {t(
                "No buyers available for this crop at the moment.",
                "ಈ ಸಮಯದಲ್ಲಿ ಈ ಬೆಳೆಗೆ ಯಾವುದೇ ಖರೀದಿದಾರರು ಲಭ್ಯವಿಲ್ಲ."
              )}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
