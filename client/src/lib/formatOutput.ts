import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

const PNEUMOCOCCAL_VACCINES = ['Prevenar 13', 'PCV15', 'PCV20'];

export function formatClinicalNotes(
  template: MilestoneTemplate,
  additionalNotes: string,
  globalVaccineLots: GlobalVaccineLot[],
  cdsDone: "yes" | "no" | "other" = "no",
  cdsFreeText: string = "",
  optionalVaccineSelections: Record<string, boolean> = {},
  paymentMode: "cda" | "credit_card" | "paynow" | "other" = "cda",
  paymentOtherText: string = ""
): string {
  const today = new Date().toLocaleDateString('en-GB');

  // Filter checked vaccines and include selected optional vaccines, exclude Child Developmental Screening from vaccine table
  let checkedVaccines = template.vaccines.filter(
    v => {
      // Exclude Child Developmental Screening from vaccine table
      if (v.name.toLowerCase().includes('child developmental screening')) {
        return false;
      }
      // Include if checked by default, or if it's an optional vaccine that was selected
      return v.checked || optionalVaccineSelections[v.name] === true;
    }
  );

  // Handle pneumococcal vaccine exclusivity
  const checkedPneumococcal = checkedVaccines.filter(v =>
    PNEUMOCOCCAL_VACCINES.includes(v.name)
  );

  // If PCV15 or PCV20 is checked, exclude Prevenar 13
  if (checkedPneumococcal.some(v => v.name === 'PCV15' || v.name === 'PCV20')) {
    checkedVaccines = checkedVaccines.filter(v => v.name !== 'Prevenar 13');
  }

  // Populate lot numbers from global settings if empty
  checkedVaccines = checkedVaccines.map(vaccine => {
    if (!vaccine.lotNumber || vaccine.lotNumber.trim() === '') {
      const globalLot = globalVaccineLots.find(
        lot => lot.vaccineName === vaccine.name
      );
      if (globalLot) {
        return { ...vaccine, lotNumber: globalLot.lotNumber };
      }
    }
    return vaccine;
  });

  // Check if CDS was included
  const hasCDS = template.vaccines.some(
    v => v.checked && v.name.toLowerCase().includes('child developmental screening')
  );

  let output = `Date of Visit: ${today}\n\n`;

  output += `Vaccine Administration Documentation\n\n`;

  // Add table start marker for UI to detect
  output += `[TABLE_START]\n`;

  // Find the maximum width for each column to ensure proper alignment with spaces
  const maxVaccineNameWidth = Math.max(
    'Vaccine Name'.length,
    ...checkedVaccines.map(v => v.name.length)
  );
  const maxDosageWidth = Math.max(
    'Dosage Sequence'.length,
    ...checkedVaccines.map(v => v.dosageSequence.length)
  );

  // Create table header with space padding for clipboard (increased spacing)
  const vaccineHeader = 'Vaccine Name'.padEnd(maxVaccineNameWidth + 8, ' ');
  const dosageHeader = 'Dosage Sequence'.padEnd(maxDosageWidth + 8, ' ');
  const lotHeader = 'Lot Number';
  output += `${vaccineHeader}${dosageHeader}${lotHeader}\n`;

  // Add each checked vaccine as a table row with space padding (increased spacing)
  checkedVaccines.forEach(vaccine => {
    const vaccineName = vaccine.name.padEnd(maxVaccineNameWidth + 8, ' ');
    const dosageSeq = vaccine.dosageSequence.padEnd(maxDosageWidth + 8, ' ');
    const lotNum = vaccine.lotNumber;
    output += `${vaccineName}${dosageSeq}${lotNum}\n`;
  });

  // Add table end marker
  output += `[TABLE_END]\n\n`;

  if (cdsDone === "yes") {
    output += `CDS Done by you during this visit?: Yes\n`;
  } else if (cdsDone === "no") {
    output += `CDS Done by you during this visit?: No\n`;
  } else if (cdsDone === "other" && cdsFreeText.trim()) {
    output += `CDS Done by you during this visit?: ${cdsFreeText.trim()}\n`;
  }

  // Add payment mode if optional vaccines were selected (excluding Influenza)
  const hasOptionalVaccines = Object.entries(optionalVaccineSelections).some(
    ([vaccineName, isSelected]) => 
      isSelected === true && !vaccineName.toLowerCase().includes('influenza')
  );
  if (hasOptionalVaccines) {
    output += `\n`;
    if (paymentMode === "cda") {
      output += `Mode of payment: CDA\n`;
    } else if (paymentMode === "credit_card") {
      output += `Mode of payment: Credit Card\n`;
    } else if (paymentMode === "paynow") {
      output += `Mode of payment: Paynow\n`;
    } else if (paymentMode === "other" && paymentOtherText.trim()) {
      output += `Mode of payment: ${paymentOtherText.trim()}\n`;
    }
  }

  // Add additional notes at the bottom
  if (additionalNotes.trim()) {
    output += `\nAdditional Notes:\n${additionalNotes.trim()}\n`;
  }

  return output;
}