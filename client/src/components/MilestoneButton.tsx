
import { Button } from "@/components/ui/button";

interface MilestoneButtonProps {
  name: string;
  vaccineCount: number;
  isActive: boolean;
  onClick: () => void;
}

export default function MilestoneButton({ name, isActive, onClick }: MilestoneButtonProps) {
  return (
    <Button
      variant={isActive ? "default" : "ghost"}
      className="w-full justify-start text-left h-auto py-3 px-4"
      onClick={onClick}
      data-testid={`button-milestone-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <span className="font-medium text-sm">{name}</span>
    </Button>
  );
}
