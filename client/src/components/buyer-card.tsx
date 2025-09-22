import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import type { Buyer } from "@shared/schema";

interface BuyerCardProps {
  buyer: Buyer;
}

export function BuyerCard({ buyer }: BuyerCardProps) {
  const { language, t } = useLanguage();

  return (
    <Card className="bg-card rounded-lg border border-border shadow-sm" data-testid={`card-buyer-${buyer.id}`}>
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className={`text-xl font-semibold text-card-foreground mb-2 ${language === 'kannada' ? 'kannada' : ''}`} data-testid={`text-buyer-name-${buyer.id}`}>
            {buyer.name[language]}
          </h3>
          <div className="space-y-2 text-muted-foreground">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-primary" />
              <span className={language === 'kannada' ? 'kannada' : ''} data-testid={`text-buyer-location-${buyer.id}`}>
                {t("Location:", "ಸ್ಥಳ:")} {buyer.place[language]}
              </span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-primary" />
              <span className={language === 'kannada' ? 'kannada' : ''} data-testid={`text-buyer-phone-${buyer.id}`}>
                {t("Phone:", "ಫೋನ್:")} {buyer.phone}
              </span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-primary" />
              <span className={language === 'kannada' ? 'kannada' : ''} data-testid={`text-buyer-email-${buyer.id}`}>
                {t("Email:", "ಇ-ಮೇಲ್:")} {buyer.email}
              </span>
            </div>
          </div>
        </div>
        <div className="flex space-x-3">
          <Button 
            asChild 
            className={`bg-primary text-primary-foreground hover:bg-accent transition-colors flex-1 ${language === 'kannada' ? 'kannada' : ''}`}
            data-testid={`button-call-${buyer.id}`}
          >
            <a href={`tel:${buyer.phone}`}>
              {t("Call Now", "ಈಗ ಕರೆ ಮಾಡಿ")}
            </a>
          </Button>
          <Button 
            asChild 
            variant="secondary"
            className={`bg-secondary text-secondary-foreground hover:bg-accent transition-colors flex-1 ${language === 'kannada' ? 'kannada' : ''}`}
            data-testid={`button-email-${buyer.id}`}
          >
            <a href={`mailto:${buyer.email}`}>
              {t("Email", "ಇ-ಮೇಲ್")}
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
