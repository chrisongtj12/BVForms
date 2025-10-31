
import { MilestoneTemplate } from "@shared/schema";

export function formatClinicalNotes(template: MilestoneTemplate, additionalNotes: string): string {
  const today = new Date().toLocaleDateString('en-GB');
  
  // Filter out Child Developmental Screening from vaccine table
  const vaccinesForTable = template.vaccines.filter(
    v => !v.name.toLowerCase().includes('child developmental screening')
  );
  
  // Check if CDS was included
  const hasCDS = template.vaccines.some(
    v => v.name.toLowerCase().includes('child developmental screening')
  );
  
  let output = `Date of Visit: ${today}\n\n`;
  
  if (additionalNotes.trim()) {
    output += `Additional Notes:\n${additionalNotes.trim()}\n\n`;
  }
  
  output += `Vaccine Administration Documentation\n\n`;
  
  // Create table header
  output += `Vaccine Name\tDosage Sequence\tLot Number\n`;
  
  // Add each vaccine as a table row
  vaccinesForTable.forEach(vaccine => {
    output += `${vaccine.name}\t${vaccine.dosageSequence}\t${vaccine.lotNumber}\n`;
  });
  
  output += `\n`;
  
  if (hasCDS) {
    output += `CDS Done by you during this visit?: Yes\n`;
  } else {
    output += `CDS Done by you during this visit?: No\n`;
  }
  
  return output;
}
