
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save } from "lucide-react";
import { MilestoneTemplate, Vaccine } from "@shared/schema";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  templates: MilestoneTemplate[];
  onSave: (templates: MilestoneTemplate[]) => void;
}

const DOSE_OPTIONS = [
  "",
  "Dose 1",
  "Dose 2",
  "Dose 3",
  "Dose 4",
  "Dose 5",
  "Booster 1",
  "Booster 2",
  "Dose 1 or Dose 2",
];

const PNEUMOCOCCAL_VACCINES = ['Prevenar 13', 'PCV15', 'PCV20'];

export default function SettingsPanel({ isOpen, onClose, templates, onSave }: SettingsPanelProps) {
  const [editedTemplates, setEditedTemplates] = useState<MilestoneTemplate[]>(templates);
  const [selectedMilestone, setSelectedMilestone] = useState<string>(templates[0]?.id || "");

  useEffect(() => {
    setEditedTemplates(templates);
  }, [templates]);

  const handleVaccineChange = (milestoneId: string, vaccineIndex: number, field: keyof Vaccine, value: string | boolean) => {
    setEditedTemplates(prev => prev.map(template => {
      if (template.id === milestoneId) {
        const updatedVaccines = [...template.vaccines];
        
        // If checking a pneumococcal vaccine, handle exclusivity
        if (field === 'checked' && value === true) {
          const vaccineName = updatedVaccines[vaccineIndex].name;
          if (PNEUMOCOCCAL_VACCINES.includes(vaccineName)) {
            // Uncheck other pneumococcal vaccines
            updatedVaccines.forEach((v, idx) => {
              if (idx !== vaccineIndex && PNEUMOCOCCAL_VACCINES.includes(v.name)) {
                updatedVaccines[idx] = { ...v, checked: false };
              }
            });
          }
        }
        
        updatedVaccines[vaccineIndex] = {
          ...updatedVaccines[vaccineIndex],
          [field]: value,
        };
        return { ...template, vaccines: updatedVaccines };
      }
      return template;
    }));
  };

  const handleSave = () => {
    onSave(editedTemplates);
    onClose();
  };

  if (!isOpen) return null;

  const selectedTemplate = editedTemplates.find(t => t.id === selectedMilestone);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative h-full w-96 bg-background border-l shadow-xl flex flex-col">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Vaccine Settings</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-settings"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="p-6 border-b">
            <Label className="text-sm font-medium mb-2 block">Select Milestone</Label>
            <Select value={selectedMilestone} onValueChange={setSelectedMilestone}>
              <SelectTrigger data-testid="select-milestone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {editedTemplates.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6">
              {selectedTemplate && (
                <div className="space-y-4">
                  <h3 className="font-medium text-sm">Vaccines for {selectedTemplate.name}</h3>
                  
                  {selectedTemplate.vaccines.map((vaccine, index) => (
                    <Card key={index} className="p-4 space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={`vaccine-checked-${index}`}
                          checked={vaccine.checked}
                          onCheckedChange={(checked) => 
                            handleVaccineChange(selectedTemplate.id, index, 'checked', checked as boolean)
                          }
                          data-testid={`checkbox-vaccine-${index}`}
                        />
                        <Label 
                          htmlFor={`vaccine-checked-${index}`} 
                          className="text-sm font-medium cursor-pointer"
                        >
                          {vaccine.name}
                        </Label>
                      </div>

                      {vaccine.checked && (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor={`dosage-${index}`} className="text-sm font-medium">
                                Dosage Sequence
                              </Label>
                              <Select
                                value={vaccine.dosageSequence}
                                onValueChange={(value) => handleVaccineChange(selectedTemplate.id, index, 'dosageSequence', value)}
                              >
                                <SelectTrigger id={`dosage-${index}`} data-testid={`select-dosage-${index}`}>
                                  <SelectValue placeholder="Select dose" />
                                </SelectTrigger>
                                <SelectContent>
                                  {DOSE_OPTIONS.map((dose) => (
                                    <SelectItem key={dose} value={dose}>
                                      {dose || "None"}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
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
                        </>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="p-6 border-t flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1" data-testid="button-save-settings">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
