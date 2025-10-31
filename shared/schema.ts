
import { z } from "zod";

export const vaccineSchema = z.object({
  name: z.string(),
  dosageSequence: z.string(),
  lotNumber: z.string(),
  checked: z.boolean().default(true),
});

export const milestoneTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  vaccines: z.array(vaccineSchema),
  additionalNotes: z.string().optional(),
});

export type Vaccine = z.infer<typeof vaccineSchema>;
export type MilestoneTemplate = z.infer<typeof milestoneTemplateSchema>;

export const insertVaccineSchema = vaccineSchema;
export const insertMilestoneTemplateSchema = milestoneTemplateSchema.omit({ id: true });

export type InsertVaccine = z.infer<typeof insertVaccineSchema>;
export type InsertMilestoneTemplate = z.infer<typeof insertMilestoneTemplateSchema>;
