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

  // Create table header with tab separation for clipboard
  output += `Vaccine Name\tDosage Sequence\tLot Number\n`;

  // Add each checked vaccine as a table row with tab separation
  checkedVaccines.forEach(vaccine => {
    output += `${vaccine.name}\t${vaccine.dosageSequence}\t${vaccine.lotNumber}\n`;
  });

  output += `\n`;

  if (cdsDone === "yes") {
    output += `CDS Done by you during this visit?: Yes\n`;
  } else if (cdsDone === "no") {
    output += `CDS Done by you during this visit?: No\n`;
  } else if (cdsDone === "other" && cdsFreeText.trim()) {
    output += `CDS Done by you during this visit?: ${cdsFreeText.trim()}\n`;
  }

  // Add payment mode if optional vaccines were selected
  const hasOptionalVaccines = Object.values(optionalVaccineSelections).some(v => v === true);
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