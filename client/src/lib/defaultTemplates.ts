
import { MilestoneTemplate } from "@shared/schema";

export const defaultTemplates: MilestoneTemplate[] = [
  {
    id: "2month",
    name: "2 Month Visit",
    vaccines: [
      { name: "Hexaxim", dosageSequence: "Dose 1", lotNumber: "", checked: true },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "", checked: true },
      { name: "PCV20", dosageSequence: "Dose 1", lotNumber: "", checked: false },
      { name: "Rotarix", dosageSequence: "Dose 1", lotNumber: "", checked: false },
    ],
  },
  {
    id: "4month",
    name: "4 Month Visit",
    vaccines: [
      { name: "Pentaxim", dosageSequence: "Dose 2", lotNumber: "", checked: true },
      { name: "Prevenar 13", dosageSequence: "Dose 1", lotNumber: "", checked: true },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "", checked: true },
      { name: "PCV15", dosageSequence: "Dose 1", lotNumber: "", checked: false },
      { name: "PCV20", dosageSequence: "Dose 2", lotNumber: "", checked: false },
      { name: "Rotarix", dosageSequence: "Dose 2", lotNumber: "", checked: false },
    ],
  },
  {
    id: "6month",
    name: "6 Month Visit",
    vaccines: [
      { name: "Hexaxim", dosageSequence: "Dose 3", lotNumber: "", checked: true },
      { name: "Prevenar 13", dosageSequence: "Dose 2", lotNumber: "", checked: true },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "", checked: true },
      { name: "PCV15", dosageSequence: "Dose 2", lotNumber: "", checked: false },
      { name: "PCV20", dosageSequence: "Dose 3", lotNumber: "", checked: false },
      { name: "Influenza vaccine", dosageSequence: "", lotNumber: "", checked: false },
    ],
  },
  {
    id: "12month",
    name: "12 Month Visit",
    vaccines: [
      { name: "MMR", dosageSequence: "Dose 1", lotNumber: "", checked: true },
      { name: "Varicella", dosageSequence: "Dose 1", lotNumber: "", checked: true },
      { name: "Prevenar 13", dosageSequence: "Booster 1", lotNumber: "", checked: true },
      { name: "Child Developmental Screening", dosageSequence: "", lotNumber: "", checked: true },
      { name: "PCV15", dosageSequence: "Booster 1", lotNumber: "", checked: false },
      { name: "PCV20", dosageSequence: "Booster 1", lotNumber: "", checked: false },
    ],
  },
  {
    id: "15month",
    name: "15 Month Visit",
    vaccines: [
      { name: "MMR", dosageSequence: "Dose 2", lotNumber: "", checked: true },
      { name: "Varicella", dosageSequence: "Dose 2", lotNumber: "", checked: true },
      { name: "Influenza vaccine", dosageSequence: "Dose 1", lotNumber: "", checked: false },
      { name: "Havrix Jr", dosageSequence: "Dose 1", lotNumber: "", checked: false },
    ],
  },
  {
    id: "18month",
    name: "18 Month Visit",
    vaccines: [
      { name: "Pentaxim", dosageSequence: "Booster 1", lotNumber: "", checked: true },
      { name: "Influenza vaccine", dosageSequence: "Dose 1 or Dose 2", lotNumber: "", checked: false },
      { name: "Havrix Jr", dosageSequence: "Dose 2", lotNumber: "", checked: false },
    ],
  },
];
