import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Search, MapPin } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BuyerCard } from "@/components/buyer-card";
import { useLanguage } from "@/hooks/use-language";
import type { Crop, Buyer } from "@shared/schema";

export default function CropBuyers() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string>("ALL_LOCATIONS");

  const { data: crop, isLoading: cropLoading } = useQuery<Crop>({
    queryKey: ["/api/crops", id],
  });

  const { data: buyers, isLoading: buyersLoading } = useQuery<Buyer[]>({
    queryKey: ["/api/crops", id, "buyers"],
  });

  const isLoading = cropLoading || buyersLoading;

  // Extract unique locations for filter dropdown
  const uniqueLocations = useMemo(() => {
    if (!buyers) return [];
    const locations = buyers.map(buyer => buyer.place[language]);
    return Array.from(new Set(locations)).sort();
  }, [buyers, language]);

  // Filter buyers based on search term and selected location
  const filteredBuyers = useMemo(() => {
    if (!buyers) return [];
    
    return buyers.filter(buyer => {
      const matchesSearch = buyer.name[language].toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = !selectedLocation || selectedLocation === "ALL_LOCATIONS" || buyer.place[language] === selectedLocation;
      return matchesSearch && matchesLocation;
    });
  }, [buyers, searchTerm, selectedLocation, language]);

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
          
          <p className={`text-muted-foreground mb-6 ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-buyers-description">
            {t(
              "Available buyers for this crop:",
              "ಈ ಬೆಳೆಗೆ ಲಭ್ಯವಿರುವ ಖರೀದಿದಾರರು:"
            )}
          </p>

          {/* Search and Filter Controls */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder={t("Search buyers...", "ಖರೀದಿದಾರರನ್ನು ಹುಡುಕಿ...")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-10 ${language === 'kannada' ? 'kannada' : ''}`}
                data-testid="input-search-buyers"
              />
            </div>
            <div className="w-full sm:w-64">
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className={language === 'kannada' ? 'kannada' : ''} data-testid="select-location-filter">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder={t("Filter by location", "ಸ್ಥಳದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL_LOCATIONS" className={language === 'kannada' ? 'kannada' : ''}>
                    {t("All locations", "ಎಲ್ಲಾ ಸ್ಥಳಗಳು")}
                  </SelectItem>
                  {uniqueLocations.map((location) => (
                    <SelectItem key={location} value={location} className={language === 'kannada' ? 'kannada' : ''}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {buyers && buyers.length > 0 ? (
          filteredBuyers.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="grid-buyers">
              {filteredBuyers.map((buyer) => (
                <BuyerCard key={buyer.id} buyer={buyer} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className={`text-lg text-muted-foreground ${language === 'kannada' ? 'kannada' : ''}`} data-testid="text-no-filtered-buyers">
                {t(
                  "No buyers found matching your search criteria. Try adjusting your search or location filter.",
                  "ನಿಮ್ಮ ಹುಡುಕಾಟ ಮಾನದಂಡಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಖರೀದಿದಾರರು ಕಂಡುಬಂದಿಲ್ಲ. ನಿಮ್ಮ ಹುಡುಕಾಟ ಅಥವಾ ಸ್ಥಳ ಫಿಲ್ಟರ್ ಅನ್ನು ಹೊಂದಿಸಲು ಪ್ರಯತ್ನಿಸಿ."
                )}
              </p>
            </div>
          )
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
