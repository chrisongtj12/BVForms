import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface AdditionalNotesInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AdditionalNotesInput({ value, onChange }: AdditionalNotesInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="additional-notes" className="text-sm font-medium">
        Additional Notes (Optional)
      </Label>
      <Textarea
        id="additional-notes"
        placeholder="Add any custom notes for this visit..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-24 resize-none"
        data-testid="input-additional-notes"
      />
    </div>
  );
}
