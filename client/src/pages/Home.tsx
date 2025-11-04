import { useState, useEffect } from "react";
import { Settings, RotateCcw, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import MilestoneButton from "@/components/MilestoneButton";
import OutputDisplay from "@/components/OutputDisplay";
import SettingsPanel from "@/components/SettingsPanel";
import AdditionalNotesInput from "@/components/AdditionalNotesInput";
import { defaultTemplates } from "@/lib/defaultTemplates";
import { formatClinicalNotes } from "@/lib/formatOutput";
import { MilestoneTemplate, GlobalVaccineLot } from "@shared/schema";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Home() {
  const [templates, setTemplates] = useState<MilestoneTemplate[]>([]);
  const [globalVaccineLots, setGlobalVaccineLots] = useState<GlobalVaccineLot[]>([]);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("");
  const [additionalNotes, setAdditionalNotes] = useState("\n\nFollow up plan: \n");
  const [cdsDone, setCdsDone] = useState<"yes" | "no" | "other">("no");
  const [cdsFreeText, setCdsFreeText] = useState("");
  const [optionalVaccineSelections, setOptionalVaccineSelections] = useState<Record<string, boolean>>({});
  const [paymentMode, setPaymentMode] = useState<"cda" | "credit_card" | "paynow" | "other">("cda");
  const [paymentOtherText, setPaymentOtherText] = useState("");
  const [generatedOutput, setGeneratedOutput] = useState("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const [influenzaDose, setInfluenzaDose] = useState<"dose1" | "dose2">("dose1"); // Added state for influenza dose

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
        // Dynamically adjust follow-up plan based on PCV vaccine selection
        let adjustedNotes = additionalNotes;

        // Check if PCV15 or PCV20 is selected
        const isPCV15Selected = optionalVaccineSelections['PCV15'] === true;
        const isPCV20Selected = optionalVaccineSelections['PCV20'] === true;

        // Replace PCV13 with the selected alternative
        if (isPCV15Selected) {
          adjustedNotes = adjustedNotes.replace(/PCV13/g, 'PCV15');
        } else if (isPCV20Selected) {
          adjustedNotes = adjustedNotes.replace(/PCV13/g, 'PCV20');
        }

        const output = formatClinicalNotes(
          selectedTemplate,
          adjustedNotes,
          globalVaccineLots,
          cdsDone,
          cdsFreeText,
          optionalVaccineSelections,
          paymentMode,
          paymentOtherText,
          influenzaDose // Pass influenzaDose to formatClinicalNotes
        );
        setGeneratedOutput(output);
      }
    }
  }, [selectedMilestoneId, additionalNotes, cdsDone, cdsFreeText, optionalVaccineSelections, paymentMode, paymentOtherText, templates, globalVaccineLots, influenzaDose]); // Add influenzaDose to dependency array

  // Reset optional vaccine selections and set prefill data when milestone changes
  useEffect(() => {
    setOptionalVaccineSelections({});

    // Prefill CDS based on milestone
    const cdsYesMilestones = ['2month', '4month', '12month', '18month'];
    const cdsNoMilestones = ['6month', '15month'];

    if (cdsYesMilestones.includes(selectedMilestoneId)) {
      setCdsDone('yes');
    } else if (cdsNoMilestones.includes(selectedMilestoneId)) {
      setCdsDone('no');
    }

    // Prefill follow-up plan based on milestone
    const followUpPlans: Record<string, string> = {
      '2month': '\n\nFollow up plan:\nNext visit 4m Doctor BV for 5in1, PCV13\n',
      '4month': '\n\nFollow up plan:\nNext visit 6m nurse BV for 6in1 and PCV13\n',
      '6month': '\n\nFollow up plan:\nNext visit 12m doctor BV for MMR + V + PCV13\n',
      '12month': '\n\nFollow up plan:\nNext visit 15m nurse visit for MMR + V and flu\n',
      '15month': '\n\nFollow up plan:\nNext visit 18m doctor BV for 5in1 and flu\n',
      '18month': '\n\nFollow up plan:\nDischarge\n',
    };

    const followUpPlan = followUpPlans[selectedMilestoneId] || '\n\nFollow up plan: \n';
    setAdditionalNotes(followUpPlan);
  }, [selectedMilestoneId]);

  // Update Additional Notes when PCV or Rotarix vaccine selection changes
  useEffect(() => {
    const isPCV15Selected = optionalVaccineSelections['PCV15'] === true;
    const isPCV20Selected = optionalVaccineSelections['PCV20'] === true;
    const isRotarixSelected = optionalVaccineSelections['Rotarix'] === true;
    const isRotarixNo = optionalVaccineSelections['Rotarix'] === false;

    setAdditionalNotes(prevNotes => {
      let updatedNotes = prevNotes;

      // For 2-month visit, handle Rotarix inclusion/exclusion
      if (selectedMilestoneId === '2month') {
        if (isRotarixSelected && !updatedNotes.includes('Rotarix D2')) {
          // Include Rotarix D2 - check all possible PCV variants
          if (updatedNotes.includes('Next visit 4m Doctor BV for 5in1, PCV13\n')) {
            updatedNotes = updatedNotes.replace(
              'Next visit 4m Doctor BV for 5in1, PCV13\n',
              'Next visit 4m Doctor BV for 5in1, PCV13 and Rotarix D2\n'
            );
          } else if (updatedNotes.includes('Next visit 4m Doctor BV for 5in1, PCV15\n')) {
            updatedNotes = updatedNotes.replace(
              'Next visit 4m Doctor BV for 5in1, PCV15\n',
              'Next visit 4m Doctor BV for 5in1, PCV15 and Rotarix D2\n'
            );
          } else if (updatedNotes.includes('Next visit 4m Doctor BV for 5in1, PCV20\n')) {
            updatedNotes = updatedNotes.replace(
              'Next visit 4m Doctor BV for 5in1, PCV20\n',
              'Next visit 4m Doctor BV for 5in1, PCV20 and Rotarix D2\n'
            );
          }
        } else if (isRotarixNo && updatedNotes.includes('Rotarix D2')) {
          // Exclude Rotarix D2
          updatedNotes = updatedNotes.replace(' and Rotarix D2', '');
        }
      }

      // Handle PCV vaccine replacement
      if (isPCV15Selected) {
        updatedNotes = updatedNotes.replace(/PCV13/g, 'PCV15');
      } else if (isPCV20Selected) {
        updatedNotes = updatedNotes.replace(/PCV13/g, 'PCV20');
      }

      return updatedNotes;
    });
  }, [optionalVaccineSelections, selectedMilestoneId]);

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
    setCdsFreeText("");
    setOptionalVaccineSelections({});
    setPaymentMode("cda");
    setPaymentOtherText("");
    setAdditionalNotes("");
    setInfluenzaDose("dose1"); // Reset influenza dose
  };

  const selectedTemplate = templates.find(t => t.id === selectedMilestoneId);

  console.log('Current templates:', templates);
  console.log('Selected milestone:', selectedMilestoneId);

  const SidebarContent = () => (
    <>
      <div className="p-4 md:p-6 border-b border-sidebar-border bg-white">
        <img
          src="/speedoc-logo.jpg"
          alt="Speedoc"
          className="h-10 md:h-12"
          data-testid="image-speedoc-logo"
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-3">
            Select Milestone
          </p>
          {templates.length > 0 ? (
            templates.map((template) => (
              <MilestoneButton
                key={template.id}
                name={template.name}
                vaccineCount={template.vaccines.filter(v => v.checked).length}
                isActive={selectedMilestoneId === template.id}
                onClick={() => {
                  setSelectedMilestoneId(template.id);
                  setIsMobileMenuOpen(false);
                }}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground px-3">Loading...</p>
          )}
        </div>
      </div>

      <div className="p-4 md:p-5 border-t border-sidebar-border bg-white">
        <Button
          variant="outline"
          className="w-full justify-start font-medium"
          onClick={() => {
            setIsSettingsOpen(true);
            setIsMobileMenuOpen(false);
          }}
          data-testid="button-open-settings"
        >
          <Settings className="w-4 h-4 mr-2" />
          Vaccine Settings
        </Button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-80 border-r bg-sidebar flex-col shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile Menu */}
      {isMobile && (
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetContent side="left" className="w-80 p-0 bg-sidebar">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      )}

      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        <header className="border-b bg-white p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-3">
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
            )}
            <div className="flex-1">
              <h2 className="text-lg md:text-xl font-bold text-foreground tracking-tight" data-testid="text-selected-milestone">
                {selectedTemplate?.name || "No milestone selected"}
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                {selectedTemplate ? `${selectedTemplate.vaccines.filter(v => v.checked).length} vaccines selected` : ""}
              </p>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-card-border p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm md:text-base font-semibold text-foreground">Visit Questions</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetQuestions}
                  data-testid="button-reset-questions"
                  className="gap-2"
                >
                  <RotateCcw className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden sm:inline">Reset</span>
                </Button>
              </div>

              <div className="space-y-4 md:space-y-5">
                <div className="space-y-3">
                  <Label className="text-sm font-medium">CDS done during this visit?</Label>
                  <RadioGroup value={cdsDone} onValueChange={(value) => setCdsDone(value as "yes" | "no" | "other")}>
                    <div className="flex flex-col space-y-3">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="cds-yes" data-testid="radio-cds-yes" />
                          <Label htmlFor="cds-yes" className="font-normal cursor-pointer">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="cds-no" data-testid="radio-cds-no" />
                          <Label htmlFor="cds-no" className="font-normal cursor-pointer">No</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="other" id="cds-other" data-testid="radio-cds-other" />
                          <Label htmlFor="cds-other" className="font-normal cursor-pointer">Other</Label>
                        </div>
                      </div>
                      {cdsDone === "other" && (
                        <Textarea
                          placeholder="Enter CDS details..."
                          value={cdsFreeText}
                          onChange={(e) => setCdsFreeText(e.target.value)}
                          className="min-h-20 resize-none"
                          data-testid="input-cds-freetext"
                        />
                      )}
                    </div>
                  </RadioGroup>
                </div>

                {selectedTemplate && selectedTemplate.vaccines.some(v => !v.checked) && (
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Optional vaccines done?</Label>
                    <div className="space-y-3">
                      {selectedTemplate.vaccines
                        .filter(v => !v.checked)
                        .map((vaccine) => {
                          // Special handling for Influenza to include dose selection
                          if (vaccine.name.toLowerCase().includes('influenza')) {
                            return (
                              <div key={vaccine.name} className="space-y-2">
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

                                {/* Dose selection for Influenza if selected */}
                                {optionalVaccineSelections[vaccine.name] === true && (
                                  <div className="ml-6 mt-2 space-y-2">
                                    <Label className="text-sm font-medium">Influenza Dose</Label>
                                    <RadioGroup
                                      value={influenzaDose}
                                      onValueChange={(value: "dose1" | "dose2") => setInfluenzaDose(value)}
                                    >
                                      <div className="flex items-center space-x-6">
                                        <div className="flex items-center space-x-2">
                                          <RadioGroupItem value="dose1" id="influenza-dose1" />
                                          <Label htmlFor="influenza-dose1" className="font-normal cursor-pointer">Dose 1</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                          <RadioGroupItem value="dose2" id="influenza-dose2" />
                                          <Label htmlFor="influenza-dose2" className="font-normal cursor-pointer">Dose 2</Label>
                                        </div>
                                      </div>
                                    </RadioGroup>
                                  </div>
                                )}
                              </div>
                            );
                          } else {
                            // Default handling for other optional vaccines
                            return (
                              <div key={vaccine.name} className="space-y-2">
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
                            );
                          }
                        })}
                    </div>
                  </div>
                )}


                {selectedTemplate && Object.entries(optionalVaccineSelections).some(
                  ([vaccineName, isSelected]) =>
                    isSelected === true && !vaccineName.toLowerCase().includes('influenza')
                ) && (
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Mode of payment</Label>
                    <RadioGroup value={paymentMode} onValueChange={(value) => setPaymentMode(value as "cda" | "credit_card" | "paynow" | "other")}>
                      <div className="flex flex-col space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="cda" id="payment-cda" data-testid="radio-payment-cda" />
                            <Label htmlFor="payment-cda" className="font-normal cursor-pointer">CDA</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="credit_card" id="payment-credit" data-testid="radio-payment-credit" />
                            <Label htmlFor="payment-credit" className="font-normal cursor-pointer">Credit Card</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="paynow" id="payment-paynow" data-testid="radio-payment-paynow" />
                            <Label htmlFor="payment-paynow" className="font-normal cursor-pointer">Paynow</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="other" id="payment-other" data-testid="radio-payment-other" />
                            <Label htmlFor="payment-other" className="font-normal cursor-pointer">Other</Label>
                          </div>
                        </div>
                        {paymentMode === "other" && (
                          <Textarea
                            placeholder="Enter payment details..."
                            value={paymentOtherText}
                            onChange={(e) => setPaymentOtherText(e.target.value)}
                            className="min-h-20 resize-none"
                            data-testid="input-payment-other"
                          />
                        )}
                      </div>
                    </RadioGroup>
                  </div>
                )}
              </div>
            </div>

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