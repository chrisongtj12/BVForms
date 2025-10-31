import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface AdditionalNotesInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AdditionalNotesInput({ value, onChange }: AdditionalNotesInputProps) {
  const handlePrefillSideEffects = () => {
    const sideEffectsText = "Explained side effects of all vaccinations.\nTolerated vaccination well\n\n";

    // Check if the side effects note already exists
    if (value.includes("Explained side effects of all vaccinations")) {
      return; // Don't add if already present
    }

    // Insert at the beginning of the text
    const updatedValue = sideEffectsText + value;
    onChange(updatedValue);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-card-border p-4 md:p-6">
      <h3 className="text-sm md:text-base font-semibold text-foreground mb-4">Additional Notes</h3>
      <div className="flex items-center justify-between mb-2">
        <Label htmlFor="additional-notes" className="text-xs md:text-sm font-medium">
          Additional Notes
        </Label>
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrefillSideEffects}
          className="gap-1.5"
          type="button"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Side Effects Note
        </Button>
      </div>
      <Textarea
        id="additional-notes"
        placeholder="Follow up plan: "
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-36 resize-y"
        data-testid="input-additional-notes"
      />
    </div>
  );
}