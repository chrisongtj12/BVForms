import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

export function formatClinicalNotes(
  template: MilestoneTemplate,
  additionalNotes: string,
  globalVaccineLots: GlobalVaccineLot[],
  cdsCompleted: "yes" | "no" = "no"
): string {
  const today = new Date().toLocaleDateString('en-GB');
  
  let output = `Date of Visit: ${today}\n\n`;
  
  output += `Additional Notes:\n`;
  if (additionalNotes.trim()) {
    output += `${additionalNotes.trim()}\n\n`;
  } else {
    output += `Baby presented for ${template.name.toLowerCase()} routine vaccination. Parent consented to all scheduled vaccines. Vaccines administered without complications.\n\n`;
  }
  
  output += `Vaccine Administration Documentation:\n\n`;
  
  const checkedVaccines = template.vaccines.filter(v => v.checked);
  
  checkedVaccines.forEach((vaccine, index) => {
    const globalLot = globalVaccineLots.find(gl => gl.vaccineName === vaccine.name);
    const lotNumber = globalLot?.lotNumber || vaccine.lotNumber;
    
    output += `Vaccine Name: ${vaccine.name}\n`;
    output += `Dosage Sequence: ${vaccine.dosageSequence}\n`;
    output += `Lot Number: ${lotNumber}\n`;
    if (index < checkedVaccines.length - 1) {
      output += `\n`;
    }
  });
  
  output += `\nCDS Done by you during this visit?: ${cdsCompleted === "yes" ? 'Yes' : 'No'}\n`;
  output += `Post-vaccination observation completed. No adverse reactions noted.`;
  
  return output;
}
