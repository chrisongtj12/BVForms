import { useState } from 'react';
import SettingsPanel from '../SettingsPanel';
import { Button } from "@/components/ui/button";
import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

export default function SettingsPanelExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  const sampleTemplates: MilestoneTemplate[] = [
    {
      id: "2month",
      name: "2 Month Visit",
      vaccines: [
        { name: "DTaP", dosageSequence: "Dose 1", lotNumber: "DTP123456", checked: true },
        { name: "IPV", dosageSequence: "Dose 1", lotNumber: "IPV789012", checked: true },
      ],
    },
  ];

  const sampleGlobalLots: GlobalVaccineLot[] = [];

  return (
    <div className="h-screen w-full">
      <Button onClick={() => setIsOpen(true)}>Open Settings</Button>
      <SettingsPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        templates={sampleTemplates}
        globalVaccineLots={sampleGlobalLots}
        onSave={(templates, globalLots) => {
          console.log('Saved templates:', templates);
          console.log('Saved global lots:', globalLots);
          setIsOpen(false);
        }}
      />
    </div>
  );
}
