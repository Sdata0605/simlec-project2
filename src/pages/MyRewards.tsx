import { useNavigate } from 'react-router-dom';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { SEOHead } from '@/components/SEO';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Trophy, Medal, Award, Star, GraduationCap } from 'lucide-react';
import { useStudentBadges, useBadgeSummary } from '@/hooks/useStudentBadges';
import { useCertificateDetails } from '@/hooks/useCertificateDetails';
import { useIsMobile } from '@/hooks/use-mobile';
import CourseCertificate from '@/components/rewards/CourseCertificate';
import { BottomNav } from '@/components/mobile/BottomNav';

const badgeConfig = {
  bronze: { label: 'Bronze · topic', emoji: '🥉', icon: Award },
  silver: { label: 'Silver · chapter', emoji: '🥈', icon: Medal },
  gold: { label: 'Gold', emoji: '🥇', icon: Trophy },
  master: { label: 'Master', emoji: '⭐', icon: Star },
  course_complete: { label: 'Course complete', emoji: '🎓', icon: GraduationCap },
};

const MyRewards = () => {
  const navigate = useNavigate();
  const { badges, summary, isLoading } = useBadgeSummary();
  const { data: certificates, isLoading: certsLoading } = useCertificateDetails();
  const isMobile = useIsMobile();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        {!isMobile && <DashboardHeader />}
        <main className="flex-1 p-4 space-y-4">
          <Skeleton className="h-8 w-48 rounded-2xl" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 rounded-2xl" />)}
          </div>
        </main>
        {isMobile ? <BottomNav /> : <Footer />}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEOHead title="My Rewards | Lumora" description="View your earned badges and achievements" />
      {!isMobile && <DashboardHeader />}

      {/* Header */}
      <div className="bg-gradient-hero border-b border-border px-4 pt-8 pb-14 md:pt-10 md:pb-16 rounded-b-3xl md:rounded-none">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-card" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
          <p className="ml-11 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Achievements</p>
          <h1 className="ml-11 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">My rewards</h1>
          <p className="ml-11 text-sm text-muted-foreground">Every badge here is something you've learned.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <main className="flex-1 px-4 -mt-8 pb-24 md:pb-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {(Object.entries(badgeConfig) as [keyof typeof badgeConfig, typeof badgeConfig[keyof typeof badgeConfig]][]).map(([type, cfg]) => (
              <Card key={type} className="rounded-2xl border border-border bg-card shadow-soft p-4 text-center">
                <div className="text-2xl md:text-3xl">{cfg.emoji}</div>
                <div className="text-2xl md:text-3xl font-semibold text-foreground [font-family:var(--font-display)]">{summary[type]}</div>
                <div className="text-[11px] md:text-xs text-muted-foreground mt-1">{cfg.label}</div>
              </Card>
            ))}
          </div>

          {/* Total */}
          <div className="text-center">
            <p className="mx-auto w-fit inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              <span className="font-semibold text-foreground">{summary.total}</span>&nbsp;badges earned
            </p>
          </div>

          {/* Certificates Section */}
          {certificates && certificates.length > 0 && (
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl md:text-2xl font-semibold text-foreground">
                <GraduationCap className="h-5 w-5 text-accent" />
                Certificates
              </h2>
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <CourseCertificate
                    key={cert.badgeId}
                    studentName={cert.studentName}
                    courseName={cert.courseName}
                    completionDate={cert.completionDate}
                    enrollmentDate={cert.enrollmentDate}
                    subjects={cert.subjects}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Badge List */}
          {(!badges || badges.length === 0) ? (
            <Card className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">No badges yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Finish a lecture video to earn your first Bronze badge. Complete a whole chapter for Silver, then keep going for Gold, Master and Course complete.
              </p>
              <Button className="mt-4 rounded-full" onClick={() => navigate('/my-courses')}>
                Start learning
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">All badges</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {badges.map((badge) => {
                  const cfg = badgeConfig[badge.badge_type as keyof typeof badgeConfig];
                  return (
                    <Card key={badge.id} className="rounded-2xl border border-border bg-card shadow-soft p-4 flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
                        <span className="text-xl">{cfg.emoji}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground truncate">{badge.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{badge.description}</p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {new Date(badge.earned_at).toLocaleDateString()}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {isMobile ? <BottomNav /> : <Footer />}
    </div>
  );
};

export default MyRewards;
