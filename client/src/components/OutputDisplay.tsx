import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface OutputDisplayProps {
  content: string;
}

export default function OutputDisplay({ content }: OutputDisplayProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Clinical notes ready to paste into Avixo",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold" data-testid="text-output-title">Generated Clinical Notes</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          disabled={!content}
          data-testid="button-copy-output"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy to Clipboard
            </>
          )}
        </Button>
      </div>
      
      <Card className="p-4">
        <div 
          className="font-mono text-sm whitespace-pre-wrap min-h-96 text-foreground leading-relaxed"
          data-testid="text-output-content"
        >
          {content || "Select a milestone to generate clinical notes..."}
        </div>
      </Card>
    </div>
  );
}
