import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ResultEmptyStateProps {
  icon: LucideIcon;
  title: string;
  text: string;
  actionLabel: string;
  actionTo: string;
}

export const ResultEmptyState = ({ icon: Icon, title, text, actionLabel, actionTo }: ResultEmptyStateProps) => (
  <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-base font-semibold text-foreground">{title}</h3>
    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    <Button asChild className="mt-5 rounded-full">
      <Link to={actionTo}>{actionLabel}</Link>
    </Button>
  </div>
);
