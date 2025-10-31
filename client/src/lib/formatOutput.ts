import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

const PNEUMOCOCCAL_VACCINES = ['Prevenar 13', 'PCV15', 'PCV20'];

export function formatClinicalNotes(
  template: MilestoneTemplate,
  additionalNotes: string,
  globalVaccineLots: GlobalVaccineLot[],
  cdsDone: "yes" | "no" = "no",
  optionalVaccineSelections: Record<string, boolean> = {}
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

  if (additionalNotes.trim()) {
    output += `Additional Notes:\n${additionalNotes.trim()}\n\n`;
  }

  output += `Vaccine Administration Documentation\n\n`;

  // Create table header
  output += `Vaccine Name\tDosage Sequence\tLot Number\n`;

  // Add each checked vaccine as a table row
  checkedVaccines.forEach(vaccine => {
    output += `${vaccine.name}\t${vaccine.dosageSequence}\t${vaccine.lotNumber}\n`;
  });

  output += `\n`;

  if (cdsDone === "yes") {
    output += `CDS Done by you during this visit?: Yes\n`;
  } else {
    output += `CDS Done by you during this visit?: No\n`;
  }

  return output;
}