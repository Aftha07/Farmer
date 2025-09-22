import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";
import type { Crop } from "@shared/schema";

interface CropCardProps {
  crop: Crop;
}

export function CropCard({ crop }: CropCardProps) {
  const { language } = useLanguage();

  return (
    <Link href={`/crops/${crop.id}`} data-testid={`link-crop-${crop.id}`}>
      <Card className="crop-card bg-card rounded-lg border border-border overflow-hidden shadow-sm">
        <img 
          src={crop.imageUrl} 
          alt={crop.name[language]} 
          className="w-full h-48 object-cover"
          data-testid={`img-crop-${crop.id}`}
        />
        <CardContent className="p-4">
          <h3 className={`text-lg font-semibold text-card-foreground mb-2 ${language === 'kannada' ? 'kannada' : ''}`} data-testid={`text-crop-name-${crop.id}`}>
            {crop.name[language]}
          </h3>
          <p className={`text-sm text-muted-foreground ${language === 'kannada' ? 'kannada' : ''}`} data-testid={`text-crop-description-${crop.id}`}>
            {crop.description[language]}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
