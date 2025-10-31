import OutputDisplay from '../OutputDisplay';
import { Toaster } from "@/components/ui/toaster";

export default function OutputDisplayExample() {
  const sampleOutput = `Date of Visit: 31/10/2025

Additional Notes:
Baby presented for 6-month routine vaccination. Parent consented to all scheduled vaccines. Vaccines administered without complications.

Vaccine Administration Documentation:

Vaccine Name: DTaP (Diphtheria, Tetanus, Pertussis)
Dosage Sequence: Dose 3
Lot Number: DTP123456

Vaccine Name: IPV (Inactivated Polio Vaccine)
Dosage Sequence: Dose 3
Lot Number: IPV789012

Vaccine Name: Hib (Haemophilus influenzae type b)
Dosage Sequence: Dose 3
Lot Number: HIB345678

CDS Done by you during this visit?: Yes
Post-vaccination observation completed. No adverse reactions noted.`;

  return (
    <div className="max-w-4xl p-6">
      <OutputDisplay content={sampleOutput} />
      <Toaster />
    </div>
  );
}
