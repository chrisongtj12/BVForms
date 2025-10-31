import { useState } from 'react';
import SettingsPanel from '../SettingsPanel';
import { Button } from "@/components/ui/button";
import { MilestoneTemplate } from "@shared/schema";

export default function SettingsPanelExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  const sampleTemplates: MilestoneTemplate[] = [
    {
      id: "2month",
      name: "2 Month Visit",
      vaccines: [
        { name: "DTaP", dosageSequence: "Dose 1", lotNumber: "DTP123456" },
        { name: "IPV", dosageSequence: "Dose 1", lotNumber: "IPV789012" },
      ],
    },
  ];

  return (
    <div className="h-screen w-full">
      <Button onClick={() => setIsOpen(true)}>Open Settings</Button>
      <SettingsPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        templates={sampleTemplates}
        onSave={(templates) => {
          console.log('Saved templates:', templates);
          setIsOpen(false);
        }}
      />
    </div>
  );
}
