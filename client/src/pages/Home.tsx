import { useState, useEffect } from "react";
import { Settings, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import MilestoneButton from "@/components/MilestoneButton";
import OutputDisplay from "@/components/OutputDisplay";
import SettingsPanel from "@/components/SettingsPanel";
import AdditionalNotesInput from "@/components/AdditionalNotesInput";
import { defaultTemplates } from "@/lib/defaultTemplates";
import { formatClinicalNotes } from "@/lib/formatOutput";
import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";

export default function Home() {
  const [templates, setTemplates] = useState<MilestoneTemplate[]>([]);
  const [globalVaccineLots, setGlobalVaccineLots] = useState<GlobalVaccineLot[]>([]);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [cdsDone, setCdsDone] = useState<"yes" | "no">("no");
  const [optionalVaccineSelections, setOptionalVaccineSelections] = useState<Record<string, boolean>>({});
  const [generatedOutput, setGeneratedOutput] = useState("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    // Load data from server
    const loadData = async () => {
      try {
        // Load templates
        const templatesResponse = await fetch("/api/templates");
        let loadedTemplates: MilestoneTemplate[] = [];
        
        if (templatesResponse.ok) {
          loadedTemplates = await templatesResponse.json();
        }

        // If no templates on server, use defaults and save them
        if (!loadedTemplates || loadedTemplates.length === 0) {
          console.log('No templates on server, using defaults');
          loadedTemplates = defaultTemplates;
          await fetch("/api/templates", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(defaultTemplates),
          });
        } else {
          // Migration: Ensure all vaccines have the 'checked' property
          let needsMigration = false;
          const migratedTemplates = loadedTemplates.map((template: any) => {
            const migratedVaccines = template.vaccines.map((vaccine: any) => {
              if (vaccine.checked === undefined) {
                needsMigration = true;
                return { ...vaccine, checked: true };
              }
              return vaccine;
            });
            return { ...template, vaccines: migratedVaccines };
          });
          
          if (needsMigration) {
            console.log('Migrated templates with checked properties');
            loadedTemplates = migratedTemplates;
            await fetch("/api/templates", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(migratedTemplates),
            });
          }
        }

        console.log('Loaded templates:', loadedTemplates);
        setTemplates(loadedTemplates);
        setSelectedMilestoneId(loadedTemplates[0]?.id || "");

        // Load global lots
        const lotsResponse = await fetch("/api/global-lots");
        if (lotsResponse.ok) {
          const loadedLots = await lotsResponse.json();
          setGlobalVaccineLots(loadedLots);
        } else {
          setGlobalVaccineLots([]);
        }
      } catch (error) {
        console.error('Error loading data from server:', error);
        // Fallback to defaults
        setTemplates(defaultTemplates);
        setSelectedMilestoneId(defaultTemplates[0].id);
        setGlobalVaccineLots([]);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (selectedMilestoneId && templates.length > 0) {
      const selectedTemplate = templates.find(t => t.id === selectedMilestoneId);
      if (selectedTemplate) {
        const output = formatClinicalNotes(selectedTemplate, additionalNotes, globalVaccineLots, cdsDone, optionalVaccineSelections);
        setGeneratedOutput(output);
      }
    }
  }, [selectedMilestoneId, additionalNotes, cdsDone, optionalVaccineSelections, templates, globalVaccineLots]);

  // Reset optional vaccine selections when milestone changes
  useEffect(() => {
    setOptionalVaccineSelections({});
  }, [selectedMilestoneId]);

  const handleSaveTemplates = async (updatedTemplates: MilestoneTemplate[], updatedGlobalLots: GlobalVaccineLot[]) => {
    console.log('Saving templates:', updatedTemplates);
    console.log('Saving global lots:', updatedGlobalLots);
    
    try {
      // Save to server
      await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTemplates),
      });

      await fetch("/api/global-lots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedGlobalLots),
      });
      
      // Update state after successful save
      setTemplates(updatedTemplates);
      setGlobalVaccineLots(updatedGlobalLots);
      
      // Ensure selected milestone is still valid
      if (updatedTemplates.length > 0 && !updatedTemplates.find(t => t.id === selectedMilestoneId)) {
        setSelectedMilestoneId(updatedTemplates[0].id);
      }
    } catch (error) {
      console.error('Error saving data to server:', error);
    }
  };

  const handleResetQuestions = () => {
    setCdsDone("no");
    setOptionalVaccineSelections({});
    setAdditionalNotes("");
  };

  const selectedTemplate = templates.find(t => t.id === selectedMilestoneId);

  console.log('Current templates:', templates);
  console.log('Selected milestone:', selectedMilestoneId);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <aside className="w-80 border-r bg-sidebar flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-xl font-semibold text-sidebar-foreground" data-testid="text-app-title">
            Speedoc Vaccination Assistant
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Quick clinical note generation
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground px-3 mb-2">
              SELECT MILESTONE
            </p>
            {templates.length > 0 ? (
              templates.map((template) => (
                <MilestoneButton
                  key={template.id}
                  name={template.name}
                  vaccineCount={template.vaccines.filter(v => v.checked).length}
                  isActive={selectedMilestoneId === template.id}
                  onClick={() => setSelectedMilestoneId(template.id)}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground px-3">Loading...</p>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => setIsSettingsOpen(true)}
            data-testid="button-open-settings"
          >
            <Settings className="w-4 h-4 mr-2" />
            Vaccine Settings
          </Button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b p-4 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-foreground" data-testid="text-selected-milestone">
              {selectedTemplate?.name || "No milestone selected"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {selectedTemplate ? `${selectedTemplate.vaccines.filter(v => v.checked).length} vaccines selected` : ""}
            </p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-end mb-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetQuestions}
                data-testid="button-reset-questions"
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Questions
              </Button>
            </div>
            
            <div className="space-y-3">
              <Label className="text-sm font-medium">CDS done during this visit?</Label>
              <RadioGroup value={cdsDone} onValueChange={(value) => setCdsDone(value as "yes" | "no")}>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="cds-yes" data-testid="radio-cds-yes" />
                    <Label htmlFor="cds-yes" className="font-normal cursor-pointer">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="cds-no" data-testid="radio-cds-no" />
                    <Label htmlFor="cds-no" className="font-normal cursor-pointer">No</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {selectedTemplate && selectedTemplate.vaccines.some(v => !v.checked) && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Optional vaccines done?</Label>
                <div className="space-y-3">
                  {selectedTemplate.vaccines
                    .filter(v => !v.checked)
                    .map((vaccine, index) => (
                      <div key={`${vaccine.name}-${index}`} className="space-y-2">
                        <Label className="text-sm font-medium text-muted-foreground">{vaccine.name}</Label>
                        <RadioGroup 
                          value={optionalVaccineSelections[vaccine.name] === true ? "yes" : "no"} 
                          onValueChange={(value) => {
                            setOptionalVaccineSelections(prev => ({
                              ...prev,
                              [vaccine.name]: value === "yes"
                            }));
                          }}
                        >
                          <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="yes" id={`${vaccine.name}-yes`} />
                              <Label htmlFor={`${vaccine.name}-yes`} className="font-normal cursor-pointer">Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="no" id={`${vaccine.name}-no`} />
                              <Label htmlFor={`${vaccine.name}-no`} className="font-normal cursor-pointer">No</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <AdditionalNotesInput 
              value={additionalNotes}
              onChange={setAdditionalNotes}
            />

            <OutputDisplay content={generatedOutput} />
          </div>
        </div>
      </main>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        templates={templates}
        globalVaccineLots={globalVaccineLots}
        onSave={handleSaveTemplates}
      />
    </div>
  );
}
