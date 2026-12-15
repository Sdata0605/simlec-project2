import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type StateCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  buttonLabel: string;
  onAction: () => void;
  tone?: 'primary' | 'destructive';
};

export const StateCard = ({ icon: Icon, title, text, buttonLabel, onAction, tone = 'primary' }: StateCardProps) => (
  <div className="min-h-screen bg-background flex items-center justify-center p-6">
    <div className="w-full max-w-md rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
      <div
        className={cn(
          'mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl',
          tone === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary',
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6">{text}</p>
      <Button onClick={onAction} className="rounded-full">{buttonLabel}</Button>
    </div>
  </div>
);

export default StateCard;
