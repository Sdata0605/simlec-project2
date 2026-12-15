// Shared styling helpers for timetable day cells (used by /study-timetable and dashboard strip).

export const SUBJECT_COLORS = [
  'bg-primary/10 text-primary border-primary/30',
  'bg-accent/10 text-accent border-accent/30',
  'bg-secondary text-secondary-foreground border-border',
  'bg-warning/15 text-foreground border-warning/40',
  'bg-success/10 text-success border-success/30',
  'bg-primary/20 text-foreground border-primary/40',
  'bg-accent/20 text-foreground border-accent/40',
  'bg-muted text-foreground border-border',
];

export const colorForSubject = (id?: string | null) => {
  if (!id) return 'bg-secondary text-secondary-foreground border-border';
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return SUBJECT_COLORS[h % SUBJECT_COLORS.length];
};

export type DayBucket = 'morning' | 'afternoon' | 'night';

export const bucketOf = (date: Date): DayBucket => {
  const h = date.getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'night';
};

export const BUCKET_LABEL: Record<DayBucket, string> = {
  morning: '🌅 Morning',
  afternoon: '☀️ Afternoon',
  night: '🌙 Night',
};
