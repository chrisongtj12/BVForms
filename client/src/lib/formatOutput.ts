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
  paymentOtherText: string = "",
  influenzaDose?: "dose1" | "dose2"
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

  // Populate lot numbers from global settings if empty, then update dosage sequence for Influenza
  checkedVaccines = checkedVaccines.map(vaccine => {
    let updatedVaccine = { ...vaccine };
    
    // Populate lot number from global settings if empty
    if (!updatedVaccine.lotNumber || updatedVaccine.lotNumber.trim() === '') {
      const globalLot = globalVaccineLots.find(
        lot => lot.vaccineName === updatedVaccine.name
      );
      if (globalLot) {
        updatedVaccine.lotNumber = globalLot.lotNumber;
      }
    }
    
    // Update dosage sequence for Influenza based on user selection
    if (updatedVaccine.name.toLowerCase().includes('influenza') && influenzaDose) {
      updatedVaccine.dosageSequence = influenzaDose === "dose1" ? "Dose 1" : "Dose 2";
    }
    
    return updatedVaccine;
  });

  // Check if CDS was included
  const hasCDS = template.vaccines.some(
    v => v.checked && v.name.toLowerCase().includes('child developmental screening')
  );

  let output = `Date of Visit: ${today}\n\n`;

  output += `Vaccine Administration Documentation\n\n`;

  // Add table start marker for UI to detect
  output += `[TABLE_START]\n`;

  // Format table with fixed-width columns for better alignment in plain text
  const headers = ['Vaccine Name', 'Dosage Sequence', 'Lot Number'];
  const rows = checkedVaccines.map(v => [
    v.name,
    v.dosageSequence,
    v.lotNumber
  ]);

  // Use fixed-width padding for each column
  const colWidths = [25, 20, 15]; // Fixed widths for each column

  // Format header with padding
  const headerLine = headers
    .map((h, i) => h.padEnd(colWidths[i]))
    .join('');

  // Format data rows with padding
  const dataLines = rows
    .map(row => row.map((cell, i) => cell.padEnd(colWidths[i])).join(''))
    .join('\n');

  const tableContent = `${headerLine}\n${dataLines}`;

  output += `${tableContent}\n`;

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