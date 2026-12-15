import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface HelpCardProps {
  icon: LucideIcon;
  accent?: boolean;
  title: string;
  text: string;
  to: string;
  buttonLabel: string;
}

export const HelpCard = ({ icon: Icon, accent = false, title, text, to, buttonLabel }: HelpCardProps) => (
  <Card className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover p-5">
    <div className="flex items-center gap-4">
      <span
        className={
          accent
            ? 'inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent'
            : 'inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'
        }
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{text}</p>
      </div>
      <Button asChild variant="outline" size="sm" className="rounded-full border-border">
        <Link to={to}>{buttonLabel}</Link>
      </Button>
    </div>
  </Card>
);
