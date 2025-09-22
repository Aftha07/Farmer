import type { Buyer } from "@shared/schema";

// This file contains static buyer data for easy editing and management
// In production, this would typically come from a database or API

export const buyersData: Partial<Buyer>[] = [
  // Arecanut buyers
  {
    name: { english: "Karnataka Spices Ltd", kannada: "ಕರ್ನಾಟಕ ಸ್ಪೈಸಸ್ ಲಿಮಿಟೆಡ್" },
    place: { english: "Mangalore", kannada: "ಮಂಗಳೂರು" },
    phone: "+91 98765 43210",
    email: "buyers@karnatakaspices.com",
    cropId: "arecanut"
  },
  {
    name: { english: "South India Traders", kannada: "ದಕ್ಷಿಣ ಭಾರತ ವ್ಯಾಪಾರಿಗಳು" },
    place: { english: "Shimoga", kannada: "ಶಿವಮೊಗ್ಗ" },
    phone: "+91 99876 54321",
    email: "contact@southindiatraders.com",
    cropId: "arecanut"
  },
  // Ginger buyers
  {
    name: { english: "Kerala Ginger Export", kannada: "ಕೇರಳ ಶುಂಠಿ ರಫ್ತು" },
    place: { english: "Kochi", kannada: "ಕೊಚ್ಚಿ" },
    phone: "+91 97654 32109",
    email: "export@keralaginger.com",
    cropId: "ginger"
  },
  {
    name: { english: "Fresh Produce Co", kannada: "ತಾಜಾ ಉತ್ಪನ್ನ ಕಂಪನಿ" },
    place: { english: "Coorg", kannada: "ಕೊಡಗು" },
    phone: "+91 98765 43211",
    email: "info@freshproduce.co.in",
    cropId: "ginger"
  },
  // Add more buyers for other crops...
  // This data structure makes it easy to add new buyers by simply adding objects to this array
];
