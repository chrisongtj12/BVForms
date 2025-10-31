import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { X, Save } from "lucide-react";
import { MilestoneTemplate, Vaccine, GlobalVaccineLot } from "@shared/schema";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  templates: MilestoneTemplate[];
  onSave: (templates: MilestoneTemplate[], globalLots: GlobalVaccineLot[]) => void;
  globalVaccineLots: GlobalVaccineLot[];
}

const DEFAULT_VACCINES = [
  "Hexaxim",
  "Pentaxim",
  "Prevenar 13",
  "PCV15",
  "PCV20",
  "Rotarix",
  "MMR",
  "Varicella",
  "Influenza",
  "Havrix Jr"
];

export default function SettingsPanel({ isOpen, onClose, templates, onSave, globalVaccineLots }: SettingsPanelProps) {
  const [selectedMilestone, setSelectedMilestone] = useState<string>(templates[0]?.id || "");
  const [editedTemplates, setEditedTemplates] = useState<MilestoneTemplate[]>(templates);
  const [editedGlobalLots, setEditedGlobalLots] = useState<GlobalVaccineLot[]>(globalVaccineLots);

  // Update edited state when props change OR when panel opens
  useEffect(() => {
    if (isOpen && templates.length > 0) {
      console.log('Settings panel opened, loading templates:', templates);
      setEditedTemplates(templates);
      if (!selectedMilestone && templates[0]?.id) {
        setSelectedMilestone(templates[0].id);
      }
    }
  }, [isOpen, templates]);

  useEffect(() => {
    if (isOpen) {
      setEditedGlobalLots(globalVaccineLots);
    }
  }, [isOpen, globalVaccineLots]);

  const handleVaccineChange = (milestoneId: string, vaccineIndex: number, field: keyof Vaccine, value: string) => {
    setEditedTemplates(prev => prev.map(template => {
      if (template.id === milestoneId) {
        const updatedVaccines = [...template.vaccines];
        updatedVaccines[vaccineIndex] = {
          ...updatedVaccines[vaccineIndex],
          [field]: value,
        };
        return { ...template, vaccines: updatedVaccines };
      }
      return template;
    }));
  };

  const handleGlobalLotChange = (vaccineName: string, lotNumber: string) => {
    setEditedGlobalLots(prev => {
      const existing = prev.find(lot => lot.vaccineName === vaccineName);
      if (existing) {
        return prev.map(lot => 
          lot.vaccineName === vaccineName 
            ? { ...lot, lotNumber } 
            : lot
        );
      } else {
        return [...prev, { vaccineName, lotNumber }];
      }
    });
  };

  const handleSave = () => {
    onSave(editedTemplates, editedGlobalLots);
    onClose();
  };

  if (!isOpen) return null;

  const selectedTemplate = editedTemplates.find(t => t.id === selectedMilestone);

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-full sm:w-[600px] bg-background border-l shadow-lg">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold" data-testid="text-settings-title">Vaccine Settings</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-settings"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {/* Global Vaccine Lot Numbers */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-base mb-1">Global Vaccine Lot Numbers</h3>
                  <p className="text-xs text-muted-foreground">
                    Set default lot numbers for each vaccine type
                  </p>
                </div>

                <div className="space-y-3">
                  {DEFAULT_VACCINES.map((vaccineName) => {
                    const lotEntry = editedGlobalLots.find(lot => lot.vaccineName === vaccineName);
                    return (
                      <div key={vaccineName} className="grid grid-cols-2 gap-3 items-center">
                        <Label className="text-sm font-medium">{vaccineName}</Label>
                        <Input
                          placeholder="Lot Number"
                          value={lotEntry?.lotNumber || ""}
                          onChange={(e) => handleGlobalLotChange(vaccineName, e.target.value)}
                          data-testid={`input-global-lot-${vaccineName.toLowerCase().replace(/\s+/g, '-')}`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Template-Specific Settings */}
              <div>
                <Label htmlFor="milestone-select" className="text-sm font-medium">Milestone Templates</Label>
                <select
                  id="milestone-select"
                  value={selectedMilestone}
                  onChange={(e) => setSelectedMilestone(e.target.value)}
                  className="w-full mt-2 px-3 py-2 border rounded-md bg-background"
                  data-testid="select-milestone-settings"
                >
                  {editedTemplates.map(template => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTemplate && (
                <div className="space-y-4">
                  <h3 className="font-medium text-sm">Vaccines for {selectedTemplate.name}</h3>

                  {selectedTemplate.vaccines.map((vaccine, index) => (
                    <Card key={index} className="p-4 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`vaccine-name-${index}`} className="text-sm font-medium">
                          Vaccine Name
                        </Label>
                        <Input
                          id={`vaccine-name-${index}`}
                          value={vaccine.name}
                          onChange={(e) => handleVaccineChange(selectedTemplate.id, index, 'name', e.target.value)}
                          data-testid={`input-vaccine-name-${index}`}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`dosage-${index}`} className="text-sm font-medium">
                            Dosage Sequence
                          </Label>
                          <Input
                            id={`dosage-${index}`}
                            value={vaccine.dosageSequence}
                            onChange={(e) => handleVaccineChange(selectedTemplate.id, index, 'dosageSequence', e.target.value)}
                            data-testid={`input-dosage-${index}`}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`lot-${index}`} className="text-sm font-medium">
                            Lot Number
                          </Label>
                          <Input
                            id={`lot-${index}`}
                            value={vaccine.lotNumber}
                            onChange={(e) => handleVaccineChange(selectedTemplate.id, index, 'lotNumber', e.target.value)}
                            data-testid={`input-lot-${index}`}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-6 border-t flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-testid="button-cancel-settings"
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleSave}
              data-testid="button-save-settings"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}