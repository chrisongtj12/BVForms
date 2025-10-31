
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get templates
  app.get("/api/templates", (req, res) => {
    try {
      const templates = storage.getTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error getting templates:", error);
      res.status(500).json({ error: "Failed to get templates" });
    }
  });

  // Save templates
  app.post("/api/templates", (req, res) => {
    try {
      const templates = req.body;
      storage.saveTemplates(templates);
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving templates:", error);
      res.status(500).json({ error: "Failed to save templates" });
    }
  });

  // Get global lots
  app.get("/api/global-lots", (req, res) => {
    try {
      const lots = storage.getGlobalLots();
      res.json(lots);
    } catch (error) {
      console.error("Error getting global lots:", error);
      res.status(500).json({ error: "Failed to get global lots" });
    }
  });

  // Save global lots
  app.post("/api/global-lots", (req, res) => {
    try {
      const lots = req.body;
      storage.saveGlobalLots(lots);
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving global lots:", error);
      res.status(500).json({ error: "Failed to save global lots" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
