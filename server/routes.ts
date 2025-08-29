import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertSearchHistorySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get traceability data by lot number
  app.get("/api/traceability/:lotNumber", async (req, res) => {
    try {
      const { lotNumber } = req.params;
      
      if (!lotNumber) {
        return res.status(400).json({ 
          message: "Lot number is required" 
        });
      }

      const traceabilityData = await storage.getTraceabilityData(lotNumber);
      
      if (!traceabilityData) {
        return res.status(404).json({ 
          message: "Product not found with this lot number" 
        });
      }

      // Add to search history
      await storage.addSearchHistory({
        lotNumber: traceabilityData.product.lotNumber,
        productName: traceabilityData.product.name,
        origin: `${traceabilityData.product.origin}, ${traceabilityData.product.originLocation}`
      });

      res.json(traceabilityData);
    } catch (error) {
      console.error("Error fetching traceability data:", error);
      res.status(500).json({ 
        message: "Internal server error while fetching traceability data" 
      });
    }
  });

  // Get search history
  app.get("/api/history", async (req, res) => {
    try {
      const history = await storage.getSearchHistory();
      res.json(history);
    } catch (error) {
      console.error("Error fetching search history:", error);
      res.status(500).json({ 
        message: "Internal server error while fetching search history" 
      });
    }
  });

  // Clear search history
  app.delete("/api/history", async (req, res) => {
    try {
      // Reset search history (in a real app, this would clear the database)
      const storage = (await import("./storage")).storage as any;
      storage.searchHistoryEntries = [];
      res.json({ message: "Search history cleared successfully" });
    } catch (error) {
      console.error("Error clearing search history:", error);
      res.status(500).json({ 
        message: "Internal server error while clearing search history" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
