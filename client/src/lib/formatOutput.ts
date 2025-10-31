import { MilestoneTemplate } from "@shared/schema";

export function formatClinicalNotes(
  template: MilestoneTemplate,
  additionalNotes: string,
  cdsCompleted: boolean = true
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
  
  template.vaccines.forEach((vaccine, index) => {
    output += `Vaccine Name: ${vaccine.name}\n`;
    output += `Dosage Sequence: ${vaccine.dosageSequence}\n`;
    output += `Lot Number: ${vaccine.lotNumber}\n`;
    if (index < template.vaccines.length - 1) {
      output += `\n`;
    }
  });
  
  output += `\nCDS Done by you during this visit?: ${cdsCompleted ? 'Yes' : 'No'}\n`;
  output += `Post-vaccination observation completed. No adverse reactions noted.`;
  
  return output;
}
