import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SEOHead } from '@/components/SEO';
import { ArrowRight, LifeBuoy, MessagesSquare, Sparkles, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { StudentIDCard } from '@/components/dashboard/StudentIDCard';
import UpcomingClasses from '@/components/dashboard/UpcomingClasses';

import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { EnrolledCoursesSection } from '@/components/dashboard/EnrolledCoursesSection';
import { StudyPlanThreeDayStrip } from '@/components/dashboard/StudyPlanThreeDayStrip';
import { Footer } from '@/components/Footer';
import { DashboardSkeleton } from '@/components/skeletons/DashboardSkeleton';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardGet } from '@/lib/dashboardApi';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileLayout } from '@/components/mobile/MobileLayout';
import { useIsChecker } from '@/hooks/useIsChecker';
import { WelcomeBand, MobileWelcomeBlock } from '@/components/redesign/Dashboard/WelcomeBand';
import { HelpCard } from '@/components/redesign/Dashboard/HelpCard';

const SSLC_COURSE_ID = '4c10bc8e-acbc-4b76-b7f5-54376c030cb0';

const SSLCPromoCard = () => (
  <Card className="rounded-2xl border border-border bg-card shadow-soft bg-gradient-card p-5 md:p-6">
    <div className="flex items-start gap-4">
      <div className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Sparkles className="h-6 w-6" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-foreground">SSLC model question papers</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Practise with predicted questions, important topics and past papers, all in one place.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">Predicted</span>
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Important</span>
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Past papers</span>
        </div>
        <Button asChild size="sm" className="rounded-full mt-4">
          <Link to={`/learning/${SSLC_COURSE_ID}?tab=pyqs`}>
            <Star className="h-4 w-4 mr-1" />
            Explore the SSLC program
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </div>
    </div>
  </Card>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();
  const { isChecker, isLoading: checkerLoading } = useIsChecker();
  const isMobile = useIsMobile();
  const { data: profile } = useQuery({
    queryKey: ['dashboard-profile-flags'],
    queryFn: () => dashboardGet<{ enrolled_sslc: boolean }>('profile'),
    staleTime: 5 * 60 * 1000,
  });
  const isEnrolledInSSLC = !!profile?.enrolled_sslc;


  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [isLoading, isAuthenticated, navigate]);

  // Redirect checker users to /my-courses
  useEffect(() => {
    if (!checkerLoading && isChecker) {
      navigate('/my-courses', { replace: true });
    }
  }, [isChecker, checkerLoading, navigate]);

  // Show skeleton while checking auth or checker role
  if (isLoading || checkerLoading) {
    return <DashboardSkeleton />;
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated) {
    return <DashboardSkeleton />;
  }

  // Don't render if checker (will redirect)
  if (isChecker) {
    return <DashboardSkeleton />;
  }

  if (isMobile) {
    return (
      <>
        <SEOHead title="My Dashboard | Lumora" description="Your learning dashboard" />
        <MobileLayout title="Dashboard">
          <div className="space-y-5">
            <MobileWelcomeBlock />
            <StudentIDCard />
            {!isEnrolledInSSLC && <SSLCPromoCard />}
            <StudyPlanThreeDayStrip />
            <EnrolledCoursesSection />
            <UpcomingClasses />
            <div className="grid grid-cols-1 gap-3">
              <HelpCard
                icon={LifeBuoy}
                title="Stuck on something?"
                text="Get help with your account, payments or the app."
                to="/support"
                buttonLabel="Get help"
              />
              <HelpCard
                icon={MessagesSquare}
                accent
                title="Ask the community"
                text="Post a doubt and learn with other students."
                to="/forum"
                buttonLabel="Open forum"
              />
            </div>
          </div>
        </MobileLayout>
      </>
    );
  }

  return (
    <>
      <SEOHead title="My Dashboard | Lumora" description="Your learning dashboard" />
      <div className="min-h-screen bg-background text-foreground">
        <DashboardHeader />
        <WelcomeBand />
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 space-y-8">
          <StudentIDCard />
          {!isEnrolledInSSLC && <SSLCPromoCard />}
          <StudyPlanThreeDayStrip />
          <EnrolledCoursesSection />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <UpcomingClasses />
            </div>
            <div className="flex flex-col gap-6">
              <HelpCard
                icon={LifeBuoy}
                title="Stuck on something?"
                text="Get help with your account, payments or the app."
                to="/support"
                buttonLabel="Get help"
              />
              <HelpCard
                icon={MessagesSquare}
                accent
                title="Ask the community"
                text="Post a doubt and learn with other students."
                to="/forum"
                buttonLabel="Open forum"
              />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Dashboard;
