import { MilestoneTemplate } from "@shared/schema";

export const defaultTemplates: MilestoneTemplate[] = [
  {
    id: "2month",
    name: "2 Month Visit",
    vaccines: [
      { name: "DTaP (Diphtheria, Tetanus, Pertussis)", dosageSequence: "Dose 1", lotNumber: "DTP123456", checked: true },
      { name: "IPV (Inactivated Polio Vaccine)", dosageSequence: "Dose 1", lotNumber: "IPV789012", checked: true },
      { name: "Hib (Haemophilus influenzae type b)", dosageSequence: "Dose 1", lotNumber: "HIB345678", checked: true },
      { name: "Hepatitis B", dosageSequence: "Dose 2", lotNumber: "HEPB901234", checked: true },
      { name: "PCV13 (Pneumococcal Conjugate)", dosageSequence: "Dose 1", lotNumber: "PCV567890", checked: true },
      { name: "Rotavirus", dosageSequence: "Dose 1", lotNumber: "ROTA123456", checked: true },
    ],
  },
  {
    id: "4month",
    name: "4 Month Visit",
    vaccines: [
      { name: "DTaP (Diphtheria, Tetanus, Pertussis)", dosageSequence: "Dose 2", lotNumber: "DTP123456", checked: true },
      { name: "IPV (Inactivated Polio Vaccine)", dosageSequence: "Dose 2", lotNumber: "IPV789012", checked: true },
      { name: "Hib (Haemophilus influenzae type b)", dosageSequence: "Dose 2", lotNumber: "HIB345678", checked: true },
      { name: "PCV13 (Pneumococcal Conjugate)", dosageSequence: "Dose 2", lotNumber: "PCV567890", checked: true },
      { name: "Rotavirus", dosageSequence: "Dose 2", lotNumber: "ROTA123456", checked: true },
    ],
  },
  {
    id: "6month",
    name: "6 Month Visit",
    vaccines: [
      { name: "DTaP (Diphtheria, Tetanus, Pertussis)", dosageSequence: "Dose 3", lotNumber: "DTP123456", checked: true },
      { name: "IPV (Inactivated Polio Vaccine)", dosageSequence: "Dose 3", lotNumber: "IPV789012", checked: true },
      { name: "Hib (Haemophilus influenzae type b)", dosageSequence: "Dose 3", lotNumber: "HIB345678", checked: true },
      { name: "Hepatitis B", dosageSequence: "Dose 3", lotNumber: "HEPB901234", checked: true },
      { name: "PCV13 (Pneumococcal Conjugate)", dosageSequence: "Dose 3", lotNumber: "PCV567890", checked: true },
      { name: "Rotavirus", dosageSequence: "Dose 3", lotNumber: "ROTA123456", checked: true },
    ],
  },
  {
    id: "12month",
    name: "12 Month Visit",
    vaccines: [
      { name: "MMR (Measles, Mumps, Rubella)", dosageSequence: "Dose 1", lotNumber: "MMR234567", checked: true },
      { name: "Varicella (Chickenpox)", dosageSequence: "Dose 1", lotNumber: "VAR345678", checked: true },
      { name: "Hepatitis A", dosageSequence: "Dose 1", lotNumber: "HEPA456789", checked: true },
      { name: "PCV13 (Pneumococcal Conjugate)", dosageSequence: "Dose 4", lotNumber: "PCV567890", checked: true },
    ],
  },
  {
    id: "15month",
    name: "15 Month Visit",
    vaccines: [
      { name: "DTaP (Diphtheria, Tetanus, Pertussis)", dosageSequence: "Dose 4", lotNumber: "DTP123456", checked: true },
      { name: "Hib (Haemophilus influenzae type b)", dosageSequence: "Dose 4", lotNumber: "HIB345678", checked: true },
    ],
  },
  {
    id: "18month",
    name: "18 Month Visit",
    vaccines: [
      { name: "Hepatitis A", dosageSequence: "Dose 2", lotNumber: "HEPA456789", checked: true },
      { name: "IPV (Inactivated Polio Vaccine)", dosageSequence: "Dose 4", lotNumber: "IPV789012", checked: true },
    ],
  },
];
