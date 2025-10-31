import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Save } from "lucide-react";
import { MilestoneTemplate, Vaccine, GlobalVaccineLot } from "@shared/schema";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  templates: MilestoneTemplate[];
  globalVaccineLots: GlobalVaccineLot[];
  onSave: (templates: MilestoneTemplate[], globalLots: GlobalVaccineLot[]) => void;
}

export default function SettingsPanel({ isOpen, onClose, templates, globalVaccineLots, onSave }: SettingsPanelProps) {
  const [editedTemplates, setEditedTemplates] = useState<MilestoneTemplate[]>(templates);
  const [editedGlobalLots, setEditedGlobalLots] = useState<GlobalVaccineLot[]>(globalVaccineLots);
  const [selectedMilestone, setSelectedMilestone] = useState<string>(templates[0]?.id || "");

  const handleVaccineChange = (milestoneId: string, vaccineIndex: number, field: keyof Vaccine, value: string | boolean) => {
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

  const handleGlobalLotChange = (vaccineName: string, newLotNumber: string) => {
    setEditedGlobalLots(prev => {
      const existing = prev.find(gl => gl.vaccineName === vaccineName);
      if (existing) {
        return prev.map(gl => 
          gl.vaccineName === vaccineName ? { ...gl, lotNumber: newLotNumber } : gl
        );
      } else {
        return [...prev, { vaccineName, lotNumber: newLotNumber }];
      }
    });
  };

  const handleSave = () => {
    onSave(editedTemplates, editedGlobalLots);
    onClose();
  };

  if (!isOpen) return null;

  const selectedTemplate = editedTemplates.find(t => t.id === selectedMilestone);

  const allUniqueVaccineNames = Array.from(
    new Set(editedTemplates.flatMap(t => t.vaccines.map(v => v.name)))
  );

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-full sm:w-[600px] bg-background border-l shadow-lg">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold" data-testid="text-settings-title">Vaccine Template Settings</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-settings"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <Tabs defaultValue="milestones" className="flex-1 flex flex-col">
            <TabsList className="mx-6 mt-4">
              <TabsTrigger value="milestones" className="flex-1">Milestones</TabsTrigger>
              <TabsTrigger value="global-lots" className="flex-1">Global Lot Numbers</TabsTrigger>
            </TabsList>

            <TabsContent value="milestones" className="flex-1 mt-0">
              <ScrollArea className="h-full p-6">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="milestone-select" className="text-sm font-medium">Select Milestone</Label>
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
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`vaccine-checked-${index}`}
                              checked={vaccine.checked}
                              onCheckedChange={(checked) => 
                                handleVaccineChange(selectedTemplate.id, index, 'checked', checked as boolean)
                              }
                              data-testid={`checkbox-vaccine-${index}`}
                            />
                            <Label htmlFor={`vaccine-checked-${index}`} className="text-sm font-medium cursor-pointer">
                              Include in visit
                            </Label>
                          </div>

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
                                Default Lot Number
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
            </TabsContent>

            <TabsContent value="global-lots" className="flex-1 mt-0">
              <ScrollArea className="h-full p-6">
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Set lot numbers that will override the default lot numbers for specific vaccines across all milestones.
                  </p>
                  
                  {allUniqueVaccineNames.map((vaccineName, index) => {
                    const globalLot = editedGlobalLots.find(gl => gl.vaccineName === vaccineName);
                    return (
                      <Card key={index} className="p-4 space-y-2">
                        <Label htmlFor={`global-lot-${index}`} className="text-sm font-medium">
                          {vaccineName}
                        </Label>
                        <Input
                          id={`global-lot-${index}`}
                          placeholder="Leave empty to use default"
                          value={globalLot?.lotNumber || ""}
                          onChange={(e) => handleGlobalLotChange(vaccineName, e.target.value)}
                          data-testid={`input-global-lot-${index}`}
                        />
                      </Card>
                    );
                  })}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>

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
