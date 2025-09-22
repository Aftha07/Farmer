import { type User, type InsertUser, type Crop, type Buyer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getCrops(): Promise<Crop[]>;
  getCrop(id: string): Promise<Crop | undefined>;
  getBuyersByCrop(cropId: string): Promise<Buyer[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private crops: Map<string, Crop>;
  private buyers: Map<string, Buyer>;

  constructor() {
    this.users = new Map();
    this.crops = new Map();
    this.buyers = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize crops
    const cropsData = [
      {
        id: "arecanut",
        name: { english: "Arecanut", kannada: "ಅಡಿಕೆ" },
        description: { english: "Premium quality arecanut", kannada: "ಉನ್ನತ ಗುಣಮಟ್ಟದ ಅಡಿಕೆ" },
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "ginger",
        name: { english: "Ginger", kannada: "ಶುಂಠಿ" },
        description: { english: "Fresh organic ginger", kannada: "ತಾಜಾ ಸಾವಯವ ಶುಂಠಿ" },
        imageUrl: "https://images.unsplash.com/photo-1629628297156-9e9b8c99f49f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "corn",
        name: { english: "Corn", kannada: "ಮೆಕ್ಕೆ ಜೋಳ" },
        description: { english: "Sweet yellow corn", kannada: "ಸಿಹಿ ಹಳದಿ ಮೆಕ್ಕೆ ಜೋಳ" },
        imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "rice",
        name: { english: "Rice", kannada: "ಅಕ್ಕಿ" },
        description: { english: "Premium basmati rice", kannada: "ಉತ್ತಮ ಬಾಸ್ಮತಿ ಅಕ್ಕಿ" },
        imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "coconut",
        name: { english: "Coconut", kannada: "ತೆಂಗಿನಕಾಯಿ" },
        description: { english: "Fresh mature coconuts", kannada: "ತಾಜಾ ಪೂರ್ಣ ತೆಂಗಿನಕಾಯಿ" },
        imageUrl: "https://images.unsplash.com/photo-1581334983034-0ad43f2f4e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "sugarcane",
        name: { english: "Sugarcane", kannada: "ಕಬ್ಬು" },
        description: { english: "Sweet fresh sugarcane", kannada: "ಸಿಹಿ ತಾಜಾ ಕಬ್ಬು" },
        imageUrl: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "banana",
        name: { english: "Banana", kannada: "ಬಾಳೆ" },
        description: { english: "Organic ripe bananas", kannada: "ಸಾವಯವ ಮಾಗಿದ ಬಾಳೆ" },
        imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "pepper",
        name: { english: "Pepper", kannada: "ಮೆಣಸು" },
        description: { english: "Premium black pepper", kannada: "ಉತ್ತಮ ಕಪ್ಪು ಮೆಣಸು" },
        imageUrl: "https://images.unsplash.com/photo-1586888989120-7a6c41ad3f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "cocoa",
        name: { english: "Cocoa", kannada: "ಕೋಕೋ" },
        description: { english: "Quality cocoa beans", kannada: "ಗುಣಮಟ್ಟದ ಕೋಕೋ ಬೀಜಗಳು" },
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "cardamom",
        name: { english: "Green Cardamom", kannada: "ಹಸಿರು ಏಲಕ್ಕಿ" },
        description: { english: "Premium green cardamom", kannada: "ಉತ್ತಮ ಹಸಿರು ಏಲಕ್ಕಿ" },
        imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        id: "pineapple",
        name: { english: "Pineapple", kannada: "ಅನನಸ್" },
        description: { english: "Sweet tropical pineapple", kannada: "ಸಿಹಿ ಉಷ್ಣವಲಯದ ಅನನಸ್" },
        imageUrl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      }
    ];

    cropsData.forEach(crop => {
      this.crops.set(crop.id, crop as Crop);
    });

    // Initialize buyers
    const buyersData = [
      // Arecanut buyers
      {
        id: randomUUID(),
        name: { english: "Karnataka Spices Ltd", kannada: "ಕರ್ನಾಟಕ ಸ್ಪೈಸಸ್ ಲಿಮಿಟೆಡ್" },
        place: { english: "Mangalore", kannada: "ಮಂಗಳೂರು" },
        phone: "+91 98765 43210",
        email: "buyers@karnatakaspices.com",
        cropId: "arecanut",
        priceMin: "180",
        priceMax: "220",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 100,
        quantityMax: 5000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      {
        id: randomUUID(),
        name: { english: "South India Traders", kannada: "ದಕ್ಷಿಣ ಭಾರತ ವ್ಯಾಪಾರಿಗಳು" },
        place: { english: "Shimoga", kannada: "ಶಿವಮೊಗ್ಗ" },
        phone: "+91 99876 54321",
        email: "contact@southindiatraders.com",
        cropId: "arecanut",
        priceMin: "190",
        priceMax: "240",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 500,
        quantityMax: 10000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      // Ginger buyers
      {
        id: randomUUID(),
        name: { english: "Kerala Ginger Export", kannada: "ಕೇರಳ ಶುಂಠಿ ರಫ್ತು" },
        place: { english: "Kochi", kannada: "ಕೊಚ್ಚಿ" },
        phone: "+91 97654 32109",
        email: "export@keralaginger.com",
        cropId: "ginger",
        priceMin: "120",
        priceMax: "160",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 50,
        quantityMax: 2000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      {
        id: randomUUID(),
        name: { english: "Fresh Produce Co", kannada: "ತಾಜಾ ಉತ್ಪನ್ನ ಕಂಪನಿ" },
        place: { english: "Coorg", kannada: "ಕೊಡಗು" },
        phone: "+91 98765 43211",
        email: "info@freshproduce.co.in",
        cropId: "ginger",
        priceMin: "110",
        priceMax: "150",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 25,
        quantityMax: 1500,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      // Corn buyers
      {
        id: randomUUID(),
        name: { english: "Maize Processing Unit", kannada: "ಮೆಕ್ಕೆ ಜೋಳ ಸಂಸ್ಕರಣಾ ಘಟಕ" },
        place: { english: "Bellary", kannada: "ಬಳ್ಳಾರಿ" },
        phone: "+91 96543 21098",
        email: "orders@maizeprocessing.com",
        cropId: "corn",
        priceMin: "18",
        priceMax: "25",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 1000,
        quantityMax: 50000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      {
        id: randomUUID(),
        name: { english: "Golden Grain Traders", kannada: "ಗೋಲ್ಡನ್ ಗ್ರೇನ್ ಟ್ರೇಡರ್ಸ್" },
        place: { english: "Raichur", kannada: "ರಾಯಚೂರು" },
        phone: "+91 95432 10987",
        email: "buy@goldengrain.co.in",
        cropId: "corn",
        priceMin: "20",
        priceMax: "28",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 500,
        quantityMax: 25000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      // Rice buyers
      {
        id: randomUUID(),
        name: { english: "Karnataka Rice Mills", kannada: "ಕರ್ನಾಟಕ ಅಕ್ಕಿ ಗಿರಣಿಗಳು" },
        place: { english: "Mysore", kannada: "ಮೈಸೂರು" },
        phone: "+91 94321 09876",
        email: "purchase@karnatakarice.com",
        cropId: "rice",
        priceMin: "35",
        priceMax: "45",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 1000,
        quantityMax: 100000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      {
        id: randomUUID(),
        name: { english: "Premium Grain Co", kannada: "ಪ್ರೀಮಿಯಂ ಗ್ರೇನ್ ಕಂಪನಿ" },
        place: { english: "Hassan", kannada: "ಹಾಸನ" },
        phone: "+91 93210 98765",
        email: "quality@premiumgrain.in",
        cropId: "rice",
        priceMin: "40",
        priceMax: "50",
        priceUnit: { english: "per kg", kannada: "ಪ್ರತಿ ಕೆಜಿ" },
        currency: "INR",
        quantityMin: 500,
        quantityMax: 75000,
        quantityUnit: { english: "kg", kannada: "ಕೆಜಿ" }
      },
      // Coconut buyers
      {
        id: randomUUID(),
        name: { english: "Coastal Coconut Industries", kannada: "ಕರಾವಳಿ ತೆಂಗಿನಕಾಯಿ ಕೈಗಾರಿಕೆಗಳು" },
        place: { english: "Udupi", kannada: "ಉಡುಪಿ" },
        phone: "+91 92109 87654",
        email: "business@coastalcoconut.com",
        cropId: "coconut",
        priceMin: "12",
        priceMax: "18",
        priceUnit: { english: "per piece", kannada: "ಪ್ರತಿ ತೆಂಗಿನಕಾಯಿ" },
        currency: "INR",
        quantityMin: 500,
        quantityMax: 20000,
        quantityUnit: { english: "pieces", kannada: "ತೆಂಗಿನಕಾಯಿಗಳು" }
      },
      {
        id: randomUUID(),
        name: { english: "Coconut Processing Hub", kannada: "ತೆಂಗಿನಕಾಯಿ ಸಂಸ್ಕರಣಾ ಕೇಂದ್ರ" },
        place: { english: "Tumkur", kannada: "ತುಮಕೂರು" },
        phone: "+91 91098 76543",
        email: "hub@coconutprocessing.co.in",
        cropId: "coconut",
        priceMin: "15",
        priceMax: "20",
        priceUnit: { english: "per piece", kannada: "ಪ್ರತಿ ತೆಂಗಿನಕಾಯಿ" },
        currency: "INR",
        quantityMin: 1000,
        quantityMax: 50000,
        quantityUnit: { english: "pieces", kannada: "ತೆಂಗಿನಕಾಯಿಗಳು" }
      },
      // Sugarcane buyers
      {
        id: randomUUID(),
        name: { english: "Karnataka Sugar Factory", kannada: "ಕರ್ನಾಟಕ ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ" },
        place: { english: "Mandya", kannada: "ಮಂಡ್ಯ" },
        phone: "+91 90987 65432",
        email: "procurement@karnatakasugar.com",
        cropId: "sugarcane",
        priceMin: "2800",
        priceMax: "3200",
        priceUnit: { english: "per ton", kannada: "ಪ್ರತಿ ಟನ್" },
        currency: "INR",
        quantityMin: 10,
        quantityMax: 500,
        quantityUnit: { english: "tons", kannada: "ಟನ್ಗಳು" }
      },
      {
        id: randomUUID(),
        name: { english: "Sweet Cane Industries", kannada: "ಸ್ವೀಟ್ ಕ್ಯಾನ್ ಇಂಡಸ್ಟ್ರೀಸ್" },
        place: { english: "Bagalkot", kannada: "ಬಾಗಲಕೋಟೆ" },
        phone: "+91 89876 54321",
        email: "buy@sweetcane.in",
        cropId: "sugarcane",
        priceMin: "2700",
        priceMax: "3100",
        priceUnit: { english: "per ton", kannada: "ಪ್ರತಿ ಟನ್" },
        currency: "INR",
        quantityMin: 5,
        quantityMax: 300,
        quantityUnit: { english: "tons", kannada: "ಟನ್ಗಳು" }
      },
      // Banana buyers
      {
        id: randomUUID(),
        name: { english: "Banana Export Corporation", kannada: "ಬಾಳೆ ರಫ್ತು ನಿಗಮ" },
        place: { english: "Bangalore", kannada: "ಬೆಂಗಳೂರು" },
        phone: "+91 88765 43210",
        email: "export@bananaexport.co.in",
        cropId: "banana",
        priceMin: "25",
        priceMax: "35",
        priceUnit: { english: "per dozen", kannada: "ಪ್ರತಿ ಡಜನ್" },
        currency: "INR",
        quantityMin: 100,
        quantityMax: 5000,
        quantityUnit: { english: "dozens", kannada: "ಡಜನ್ಗಳು" }
      },
      {
        id: randomUUID(),
        name: { english: "Fresh Fruit Traders", kannada: "ತಾಜಾ ಹಣ್ಣು ವ್ಯಾಪಾರಿಗಳು" },
        place: { english: "Chickballapur", kannada: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ" },
        phone: "+91 87654 32109",
        email: "trade@freshfruit.com",
        cropId: "banana",
        priceMin: "20",
        priceMax: "30",
        priceUnit: { english: "per dozen", kannada: "ಪ್ರತಿ ಡಜನ್" },
        currency: "INR",
        quantityMin: 50,
        quantityMax: 3000,
        quantityUnit: { english: "dozens", kannada: "ಡಜನ್ಗಳು" }
      },
      // Pepper buyers
      {
        id: randomUUID(),
        name: { english: "Western Ghats Spices", kannada: "ಪಶ್ಚಿಮ ಘಟ್ಟ ಮಸಾಲೆಗಳು" },
        place: { english: "Sakleshpur", kannada: "ಸಕ್ಲೇಶಪುರ" },
        phone: "+91 86543 21098",
        email: "spices@westernghats.com",
        cropId: "pepper"
      },
      {
        id: randomUUID(),
        name: { english: "Black Gold Trading", kannada: "ಬ್ಲ್ಯಾಕ್ ಗೋಲ್ಡ್ ಟ್ರೇಡಿಂಗ್" },
        place: { english: "Chikmagalur", kannada: "ಚಿಕ್ಕಮಗಳೂರು" },
        phone: "+91 85432 10987",
        email: "pepper@blackgold.in",
        cropId: "pepper"
      },
      // Cocoa buyers
      {
        id: randomUUID(),
        name: { english: "Karnataka Cocoa Board", kannada: "ಕರ್ನಾಟಕ ಕೋಕೋ ಮಂಡಳಿ" },
        place: { english: "Hassan", kannada: "ಹಾಸನ" },
        phone: "+91 84321 09876",
        email: "board@karnatakacocoa.gov.in",
        cropId: "cocoa"
      },
      {
        id: randomUUID(),
        name: { english: "Chocolate Manufacturers Co", kannada: "ಚಾಕೊಲೇಟ್ ತಯಾರಕರ ಕಂಪನಿ" },
        place: { english: "Mysore", kannada: "ಮೈಸೂರು" },
        phone: "+91 83210 98765",
        email: "cocoa@chocolatemakers.com",
        cropId: "cocoa"
      },
      // Cardamom buyers
      {
        id: randomUUID(),
        name: { english: "Cardamom Hills Trading", kannada: "ಏಲಕ್ಕಿ ಹಿಲ್ಸ್ ಟ್ರೇಡಿಂಗ್" },
        place: { english: "Madikeri", kannada: "ಮಡಿಕೇರಿ" },
        phone: "+91 82109 87654",
        email: "cardamom@hillstrading.com",
        cropId: "cardamom"
      },
      {
        id: randomUUID(),
        name: { english: "Green Gold Exports", kannada: "ಗ್ರೀನ್ ಗೋಲ್ಡ್ ಎಕ್ಸ್ಪೋರ್ಟ್ಸ್" },
        place: { english: "Coorg", kannada: "ಕೊಡಗು" },
        phone: "+91 81098 76543",
        email: "export@greengold.co.in",
        cropId: "cardamom"
      },
      // Pineapple buyers
      {
        id: randomUUID(),
        name: { english: "Tropical Fruit Processing", kannada: "ಉಷ್ಣವಲಯ ಹಣ್ಣು ಸಂಸ್ಕರಣಾ" },
        place: { english: "Sirsi", kannada: "ಸಿರ್ಸಿ" },
        phone: "+91 80987 65432",
        email: "tropical@fruitprocessing.com",
        cropId: "pineapple"
      },
      {
        id: randomUUID(),
        name: { english: "Pineapple Juice Industries", kannada: "ಅನನಸ್ ರಸ ಕೈಗಾರಿಕೆಗಳು" },
        place: { english: "Davangere", kannada: "ದಾವಣಗೆರೆ" },
        phone: "+91 79876 54321",
        email: "juice@pineappleindustries.com",
        cropId: "pineapple"
      }
    ];

    buyersData.forEach(buyer => {
      this.buyers.set(buyer.id, buyer as Buyer);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCrops(): Promise<Crop[]> {
    return Array.from(this.crops.values());
  }

  async getCrop(id: string): Promise<Crop | undefined> {
    return this.crops.get(id);
  }

  async getBuyersByCrop(cropId: string): Promise<Buyer[]> {
    return Array.from(this.buyers.values()).filter(buyer => buyer.cropId === cropId);
  }
}

export const storage = new MemStorage();
