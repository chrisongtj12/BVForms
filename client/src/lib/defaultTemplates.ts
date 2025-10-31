
import { MilestoneTemplate } from "@shared/schema";

export const defaultTemplates: MilestoneTemplate[] = [
  {
    id: "2month",
    name: "2 Month Visit",
    vaccines: [
      { name: "Hexaxim", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "" },
      { name: "PCV20 (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Rotarix (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
    ],
  },
  {
    id: "4month",
    name: "4 Month Visit",
    vaccines: [
      { name: "Pentaxim", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Prevenar 13", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "" },
      { name: "PCV15 (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "PCV20 (Optional)", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "Rotarix (Optional)", dosageSequence: "Dose 2", lotNumber: "" },
    ],
  },
  {
    id: "6month",
    name: "6 Month Visit",
    vaccines: [
      { name: "Hexaxim", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "Prevenar 13", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "PCV15 (Optional)", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "PCV20 (Optional)", dosageSequence: "Dose 3", lotNumber: "" },
      { name: "Influenza vaccine (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "" },
    ],
  },
  {
    id: "12month",
    name: "12 Month Visit",
    vaccines: [
      { name: "MMR", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Varicella", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Prevenar 13", dosageSequence: "Dose 3", lotNumber: "" },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "" },
      { name: "PCV15 (Optional)", dosageSequence: "Dose 3", lotNumber: "" },
      { name: "PCV20 (Optional)", dosageSequence: "Dose 4", lotNumber: "" },
    ],
  },
  {
    id: "15month",
    name: "15 Month Visit",
    vaccines: [
      { name: "MMR", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "Varicella", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "Influenza vaccine (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Havrix Jr (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
    ],
  },
  {
    id: "18month",
    name: "18 Month Visit",
    vaccines: [
      { name: "Pentaxim", dosageSequence: "Dose 2", lotNumber: "" },
      { name: "Influenza vaccine (Optional)", dosageSequence: "Dose 1", lotNumber: "" },
      { name: "Havrix Jr (Optional)", dosageSequence: "Dose 2", lotNumber: "" },
    ],
  },
];
