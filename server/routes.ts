import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all crops
  app.get("/api/crops", async (req, res) => {
    try {
      const crops = await storage.getCrops();
      res.json(crops);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch crops" });
    }
  });

  // Get specific crop
  app.get("/api/crops/:id", async (req, res) => {
    try {
      const crop = await storage.getCrop(req.params.id);
      if (!crop) {
        return res.status(404).json({ message: "Crop not found" });
      }
      res.json(crop);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch crop" });
    }
  });

  // Get buyers for a specific crop
  app.get("/api/crops/:id/buyers", async (req, res) => {
    try {
      const buyers = await storage.getBuyersByCrop(req.params.id);
      res.json(buyers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch buyers" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
