import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format, formatDistanceToNow } from 'date-fns';
import { FileText, Loader2, Clock, CheckCircle2, ChevronRight, Calendar } from 'lucide-react';

import { SEOHead } from '@/components/SEO';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileLayout } from '@/components/mobile/MobileLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSelfTests } from '@/hooks/useSelfTests';
import { AutoChapterTestBanner } from '@/components/tests/AutoChapterTestBanner';

const INTRO_TEXT = "Tests you've scheduled from your timetable. We'll email you a reminder 24 hours and 1 hour before each one.";

const computeStatus = (t: any): 'upcoming' | 'live' | 'submitted' | 'missed' => {
  if (t.submitted_at) return 'submitted';
  const start = new Date(t.scheduled_at).getTime();
  const end = start + t.duration_minutes * 60_000;
  const now = Date.now();
  if (now < start) return 'upcoming';
  if (now <= end) return 'live';
  return 'missed';
};

const Countdown = ({ to }: { to: string }) => {
  const [, force] = useState(0);
  useEffect(() => {
    const i = setInterval(() => force((x) => x + 1), 30_000);
    return () => clearInterval(i);
  }, []);
  return <span>{formatDistanceToNow(new Date(to), { addSuffix: true })}</span>;
};

const TestRow = ({ t }: { t: any }) => {
  const navigate = useNavigate();
  const [, tick] = useState(0);
  useEffect(() => {
    const i = setInterval(() => tick((x) => x + 1), 15_000);
    return () => clearInterval(i);
  }, []);
  const status = computeStatus(t);
  return (
    <Card className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover p-5 flex flex-col md:flex-row md:items-center gap-4">
      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary self-start">
        <FileText className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-semibold text-foreground truncate">{t.title}</p>
          <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-medium capitalize">{t.test_type} test</Badge>
          {status === 'upcoming' && (
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-medium">Upcoming</Badge>
          )}
          {status === 'live' && (
            <Badge className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
              <span className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-accent-foreground" />
              Live now
            </Badge>
          )}
          {status === 'submitted' && (
            <Badge variant="outline" className="rounded-full bg-primary/10 text-primary border-primary/30">Submitted</Badge>
          )}
          {status === 'missed' && (
            <Badge variant="outline" className="rounded-full bg-destructive/10 text-destructive border-destructive/30">Missed</Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{format(new Date(t.scheduled_at), 'EEE, MMM d · p')}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{t.duration_minutes} min</span>
          <span>{t.total_questions} Qs ({t.mcq_count} MCQ + {t.written_count} written)</span>
        </p>
        {(() => {
          const items: string[] = t.test_type === 'topic' ? (t.topic_names || []) : (t.chapter_names || []);
          if (!items.length) return null;
          const label = t.test_type === 'topic' ? 'Topics covered' : 'Chapters covered';
          const shown = items.slice(0, 6);
          const extra = items.length - shown.length;
          return (
            <div className="mt-2 flex items-start gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground mt-0.5">{label}:</span>
              {shown.map((name, i) => (
                <Badge key={i} variant="outline" className="rounded-full border-border bg-background text-[11px] font-normal">{name}</Badge>
              ))}
              {extra > 0 && (
                <Badge variant="outline" className="rounded-full border-border bg-background text-[11px] font-normal">+{extra} more</Badge>
              )}
            </div>
          );
        })()}
        {status === 'upcoming' && (
          <p className="text-xs text-primary font-medium mt-2">Starts <Countdown to={t.scheduled_at} /></p>
        )}
        {status === 'submitted' && t.percentage !== null && (
          <p className="text-xs text-muted-foreground mt-2">Your score: <span className="font-semibold text-foreground">{t.percentage}%</span></p>
        )}
      </div>
      <div className="shrink-0 flex gap-2">
        {status === 'live' && (
          <Button className="rounded-full" onClick={() => navigate(`/my-tests/${t.id}/take`)}>
            Start test <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        )}
        {status === 'submitted' && (
          <Button variant="outline" className="rounded-full border-border" onClick={() => navigate(`/my-tests/${t.id}/result`)}>
            <CheckCircle2 className="h-4 w-4 mr-1" /> View result
          </Button>
        )}
        {status === 'upcoming' && (
          <Button variant="outline" className="rounded-full border-border" disabled>Not open yet</Button>
        )}
        {status === 'missed' && (
          <Button variant="ghost" className="rounded-full" disabled>Missed</Button>
        )}
      </div>
    </Card>
  );
};

const Inner = () => {
  const { data: tests = [], isLoading } = useSelfTests();
  return (
    <div className="space-y-5">
      <AutoChapterTestBanner />
      <Card className="rounded-2xl border border-border bg-muted/50 shadow-none p-4 md:hidden">
        <h3 className="text-base font-semibold text-foreground">Your scheduled tests</h3>
        <p className="text-sm text-muted-foreground mt-1">{INTRO_TEXT}</p>
      </Card>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : tests.length === 0 ? (
        <Card className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <FileText className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-foreground">No tests scheduled yet</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Open your timetable and choose &quot;Schedule exam&quot; to set up your first one.
          </p>
          <Button asChild className="rounded-full mt-6">
            <Link to="/timetable">Open timetable</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {tests.map((t) => <TestRow key={t.id} t={t} />)}
        </div>
      )}
    </div>
  );
};

const MyTests = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) navigate('/auth');
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading || !isAuthenticated) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (isMobile) {
    return (
      <>
        <SEOHead title="My Tests | Lumora" description="Your scheduled self-tests" />
        <MobileLayout title="My Tests"><Inner /></MobileLayout>
      </>
    );
  }

  return (
    <>
      <SEOHead title="My Tests | Lumora" description="Take and review the tests you scheduled." />
      <div className="min-h-screen bg-background text-foreground">
        <DashboardHeader />
        <section className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto max-w-4xl px-4 md:px-6 py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Practice</p>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">My tests</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{INTRO_TEXT}</p>
          </div>
        </section>
        <div className="container mx-auto max-w-4xl px-4 md:px-6 py-8">
          <Inner />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default MyTests;
