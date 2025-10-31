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
      // Remove table markers for clipboard (for Avixo compatibility)
      const clipboardText = content.replace(/\[TABLE_START\]\n/g, '').replace(/\[TABLE_END\]\n/g, '');
      await navigator.clipboard.writeText(clipboardText);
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
        {content ? (
          <div className="space-y-4 min-h-96">
            {content.split('\n\n').map((section, idx) => {
              // Check if this section contains the vaccine table
              if (section.includes('[TABLE_START]')) {
                // Extract the table content between markers
                const tableMatch = section.match(/\[TABLE_START\]\n([\s\S]*?)\[TABLE_END\]/);
                if (tableMatch) {
                  const tableContent = tableMatch[1];
                  const lines = tableContent.split('\n').filter(line => line.trim());
                  
                  if (lines.length > 0) {
                    // Parse the header line (space-padded)
                    const headerLine = lines[0];
                    const headers = ['Vaccine Name', 'Dosage Sequence', 'Lot Number'];
                    
                    // Parse data rows (space-padded)
                    const dataRows = lines.slice(1).map(line => {
                      // Split by finding the positions based on header widths
                      const parts = line.split(/\s{2,}/); // Split by 2+ spaces
                      return parts.filter(p => p.trim());
                    });
                    
                    return (
                      <div key={idx}>
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="bg-muted/50">
                              {headers.map((header, i) => (
                                <th key={i} className="border border-border p-3 text-left font-semibold text-sm">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {dataRows.map((cells, i) => (
                              <tr key={i} className="border-b border-border">
                                {cells.map((cell, j) => (
                                  <td key={j} className="border border-border p-3 text-sm">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                }
              }
              
              // Skip sections that only contain table markers
              if (section.trim() === '[TABLE_START]' || section.trim() === '[TABLE_END]') {
                return null;
              }
              
              // Regular text sections (remove any stray markers)
              const cleanSection = section.replace(/\[TABLE_START\]\n?/g, '').replace(/\[TABLE_END\]\n?/g, '');
              if (!cleanSection.trim()) return null;
              
              return (
                <div key={idx} className="text-sm whitespace-pre-wrap leading-relaxed">
                  {cleanSection}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="font-mono text-sm min-h-96 text-muted-foreground">
            Select a milestone to generate clinical notes...
          </div>
        )}
      </Card>
    </div>
  );
}
