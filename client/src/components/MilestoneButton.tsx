import { Button } from "@/components/ui/button";

interface MilestoneButtonProps {
  name: string;
  vaccineCount: number;
  isActive: boolean;
  onClick: () => void;
}

export default function MilestoneButton({ name, vaccineCount, isActive, onClick }: MilestoneButtonProps) {
  return (
    <Button
      variant={isActive ? "default" : "ghost"}
      className="w-full justify-start text-left h-auto py-3 px-4"
      onClick={onClick}
      data-testid={`button-milestone-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex flex-col items-start gap-0.5 w-full">
        <span className="font-medium text-sm">{name}</span>
        <span className="text-xs text-muted-foreground">
          {vaccineCount} {vaccineCount === 1 ? 'vaccine' : 'vaccines'}
        </span>
      </div>
    </Button>
  );
}
