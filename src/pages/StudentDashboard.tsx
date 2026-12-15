import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCurrentStudent } from "@/hooks/useCurrentStudent";
import { SEOHead } from "@/components/SEO";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MyOverviewTab } from "@/components/student/tabs/MyOverviewTab";
import { MyProgressTab } from "@/components/student/tabs/MyProgressTab";
import { MyTestsTab } from "@/components/student/tabs/MyTestsTab";
import { AttendanceCalendar } from "@/components/admin/students/AttendanceCalendar";
import { TimetableTab } from "@/components/admin/students/tabs/TimetableTab";
import { MyAILearningTab } from "@/components/student/tabs/MyAILearningTab";
import { MyCoursesTab } from "@/components/student/tabs/MyCoursesTab";
import { EngagementTab } from "@/components/admin/students/tabs/EngagementTab";
import { Mail, Phone, Calendar, User, BarChart3, FileText, CalendarDays, Clock, Brain, Activity, ArrowLeft, BookOpen, AlertCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/mobile/BottomNav";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StudentDashboardSkeleton } from "@/components/skeletons/DashboardSkeleton";
import { useDailyAttendanceHistory } from "@/hooks/useDailyAttendance";
import { Skeleton } from "@/components/ui/skeleton";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: student, isLoading: dataLoading, error } = useCurrentStudent();
  const { data: attendanceHistory, isLoading: attendanceLoading } = useDailyAttendanceHistory();

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/auth");
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Show skeleton while checking auth or loading data
  if (authLoading || dataLoading) {
    return <StudentDashboardSkeleton />;
  }

  // Don't render if not authenticated
  if (!isAuthenticated) {
    return <StudentDashboardSkeleton />;
  }

  if (error || !student) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md w-full">
          <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-foreground mb-2">We couldn't load your profile</h3>
          <p className="text-sm text-muted-foreground mb-6">
            {error?.message || "Your student profile wasn't found. Try signing in again."}
          </p>
          <Button className="rounded-full" onClick={() => navigate("/auth")}>Sign in again</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead title="My Dashboard | Lumora" description="Student learning dashboard" />
      <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0">
        <DashboardHeader />

        {/* Hero: student profile */}
        <section className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-b-none">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8">
            {/* Back link */}
            <Link to="/dashboard">
              <Button variant="ghost" size="sm" className="rounded-full -ml-2 mb-4 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to dashboard
              </Button>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <Avatar className="h-24 w-24 ring-4 ring-card shadow-soft">
                <AvatarImage src={student.avatar_url || undefined} />
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">{student.full_name[0]}</AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Student profile</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">{student.full_name}</h1>
                  {student.status === "active" ? (
                    <span className="inline-flex items-center rounded-full border border-success/30 bg-success/10 text-success px-3 py-1 text-xs font-medium capitalize">
                      {student.status}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground capitalize">
                      {student.status}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Fact grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-border bg-card shadow-soft p-4 flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground truncate">{student.email}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card shadow-soft p-4 flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground truncate">{student.phone}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card shadow-soft p-4 flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Calendar className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Enrolled on</p>
                  <p className="text-sm font-medium text-foreground truncate">{student.enrollment_date}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card shadow-soft p-4 flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Last active</p>
                  <p className="text-sm font-medium text-foreground truncate">{new Date(student.last_active).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Body: tabs */}
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="h-auto w-full justify-start gap-2 overflow-x-auto flex-nowrap md:flex-wrap rounded-2xl border border-border bg-card p-2 shadow-soft">
              <TabsTrigger value="overview" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <User className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="progress" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <BarChart3 className="h-4 w-4" />
                Progress
              </TabsTrigger>
              <TabsTrigger value="tests" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <FileText className="h-4 w-4" />
                Tests
              </TabsTrigger>
              <TabsTrigger value="attendance" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <CalendarDays className="h-4 w-4" />
                Attendance
              </TabsTrigger>
              <TabsTrigger value="timetable" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Clock className="h-4 w-4" />
                Timetable
              </TabsTrigger>
              <TabsTrigger value="courses" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <BookOpen className="h-4 w-4" />
                Courses
              </TabsTrigger>
              <TabsTrigger value="ai-learning" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Brain className="h-4 w-4" />
                AI learning
              </TabsTrigger>
              <TabsTrigger value="engagement" className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Activity className="h-4 w-4" />
                Engagement
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <MyOverviewTab student={student} />
            </TabsContent>

            <TabsContent value="progress" className="mt-6">
              <MyProgressTab student={student} />
            </TabsContent>

            <TabsContent value="tests" className="mt-6">
              <MyTestsTab student={student} />
            </TabsContent>

            <TabsContent value="attendance" className="mt-6">
              <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                {attendanceLoading ? (
                  <Skeleton className="h-[400px] w-full" />
                ) : (
                  <AttendanceCalendar
                    attendanceData={attendanceHistory || []}
                  />
                )}
              </div>
            </TabsContent>

            <TabsContent value="timetable" className="mt-6">
              <TimetableTab student={student} />
            </TabsContent>

            <TabsContent value="courses" className="mt-6">
              <MyCoursesTab student={student} />
            </TabsContent>

            <TabsContent value="ai-learning" className="mt-6">
              <MyAILearningTab student={student} />
            </TabsContent>

            <TabsContent value="engagement" className="mt-6">
              <EngagementTab student={student} />
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
        <BottomNav />
      </div>
    </>
  );
};

export default StudentDashboard;
