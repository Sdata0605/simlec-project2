import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowUpCircle } from "lucide-react";

interface SupportFeedbackButtonsProps {
  onResolve: () => void;
  onEscalate: () => void;
  compact?: boolean;
}

export const SupportFeedbackButtons = ({ onResolve, onEscalate, compact = false }: SupportFeedbackButtonsProps) => {
  if (compact) {
    return (
      <div className="bg-muted/50 rounded-2xl p-2 border border-border">
        <p className="text-xs text-muted-foreground mb-2 text-center">
          Did this resolve your issue?
        </p>
        <div className="flex gap-2 justify-center">
          <Button 
            variant="outline" 
            size="sm"
            onClick={onResolve}
            className="gap-1 text-xs h-7 px-2 rounded-full text-accent border-accent/40 hover:bg-accent/10 hover:text-accent"
          >
            <CheckCircle className="h-3 w-3" />
            Resolved
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={onEscalate}
            className="gap-1 text-xs h-7 px-2 rounded-full text-primary border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <ArrowUpCircle className="h-3 w-3" />
            Need Help
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted/50 rounded-2xl p-4 border border-border">
      <p className="text-sm text-muted-foreground mb-3 text-center">
        Did this resolve your issue?
      </p>
      <div className="flex gap-3 justify-center">
        <Button 
          variant="outline" 
          onClick={onResolve}
          className="gap-2 rounded-full text-accent border-accent/40 hover:bg-accent/10 hover:text-accent"
        >
          <CheckCircle className="h-4 w-4" />
          Yes, Resolved
        </Button>
        <Button 
          variant="outline" 
          onClick={onEscalate}
          className="gap-2 rounded-full text-primary border-primary/40 hover:bg-primary/10 hover:text-primary"
        >
          <ArrowUpCircle className="h-4 w-4" />
          Talk to our team
        </Button>
      </div>
    </div>
  );
};
