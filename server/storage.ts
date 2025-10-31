
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

const DATA_DIR = join(process.cwd(), "data");
const TEMPLATES_FILE = join(DATA_DIR, "templates.json");
const GLOBAL_LOTS_FILE = join(DATA_DIR, "global-lots.json");

export interface IStorage {
  getTemplates(): MilestoneTemplate[];
  saveTemplates(templates: MilestoneTemplate[]): void;
  getGlobalLots(): GlobalVaccineLot[];
  saveGlobalLots(lots: GlobalVaccineLot[]): void;
}

export class MemStorage implements IStorage {
  constructor() {
    // Ensure data directory exists
    if (!existsSync(DATA_DIR)) {
      const { mkdirSync } = require("fs");
      mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  getTemplates(): MilestoneTemplate[] {
    try {
      if (existsSync(TEMPLATES_FILE)) {
        const data = readFileSync(TEMPLATES_FILE, "utf-8");
        return JSON.parse(data);
      }
    } catch (error) {
      console.error("Error reading templates:", error);
    }
    return [];
  }

  saveTemplates(templates: MilestoneTemplate[]): void {
    try {
      writeFileSync(TEMPLATES_FILE, JSON.stringify(templates, null, 2));
    } catch (error) {
      console.error("Error saving templates:", error);
      throw error;
    }
  }

  getGlobalLots(): GlobalVaccineLot[] {
    try {
      if (existsSync(GLOBAL_LOTS_FILE)) {
        const data = readFileSync(GLOBAL_LOTS_FILE, "utf-8");
        return JSON.parse(data);
      }
    } catch (error) {
      console.error("Error reading global lots:", error);
    }
    return [];
  }

  saveGlobalLots(lots: GlobalVaccineLot[]): void {
    try {
      writeFileSync(GLOBAL_LOTS_FILE, JSON.stringify(lots, null, 2));
    } catch (error) {
      console.error("Error saving global lots:", error);
      throw error;
    }
  }
}

export const storage = new MemStorage();
