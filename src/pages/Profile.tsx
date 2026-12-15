import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { SEOHead } from '@/components/SEO';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { User, Mail, Phone, Calendar, Save, ArrowLeft, Trophy, ChevronRight } from 'lucide-react';
import { useBadgeSummary } from '@/hooks/useStudentBadges';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { supabase } from '@/integrations/supabase/client';
import { useIsMobile } from '@/hooks/use-mobile';
import { BottomNav } from '@/components/mobile/BottomNav';

const Profile = () => {
  const navigate = useNavigate();
  const { data: userData, isLoading, refetch } = useCurrentUser();
  const [isSaving, setIsSaving] = useState(false);
  const isMobile = useIsMobile();
  const { summary: badgeSummary } = useBadgeSummary();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    dateOfBirth: '',
  });

  useEffect(() => {
    if (userData?.profile) {
      setFormData({
        fullName: userData.profile.full_name || '',
        phone: userData.profile.phone_number || '',
        dateOfBirth: userData.profile.date_of_birth || '',
      });
    }
  }, [userData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userData?.id) {
      toast.error('Please login to update profile');
      navigate('/auth');
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: formData.fullName,
          phone_number: formData.phone,
          date_of_birth: formData.dateOfBirth || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userData.id);

      if (error) throw error;

      toast.success('Profile updated successfully!');
      refetch();
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        {!isMobile && <DashboardHeader />}
        <main className="flex-1 container mx-auto px-4 py-12">
          <Skeleton className="h-96 mb-8 rounded-2xl" />
        </main>
        {isMobile ? <BottomNav /> : <Footer />}
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        {!isMobile && <DashboardHeader />}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <Card className="p-10 text-center max-w-sm space-y-4">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Please sign in</h1>
            <p className="text-sm text-muted-foreground">Sign in to see and edit your profile.</p>
            <Button className="rounded-full" onClick={() => navigate('/auth')}>Sign in</Button>
          </Card>
        </main>
        {isMobile ? <BottomNav /> : <Footer />}
      </div>
    );
  }

  // Mobile layout
  if (isMobile) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SEOHead
          title="My Profile | Lumora"
          description="Manage your profile settings"
        />

        {/* Mobile Hero with Avatar */}
        <div className="bg-gradient-hero border-b border-border rounded-b-3xl px-4 pt-10 pb-14">
          <div className="flex items-center gap-3 mb-6">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-foreground hover:bg-card"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground">My profile</h1>
          </div>

          {/* Centered Avatar */}
          <div className="flex flex-col items-center">
            <Avatar className="h-24 w-24 ring-4 ring-card shadow-soft">
              <AvatarImage src={userData.profile?.avatar_url || undefined} />
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                {userData.profile?.full_name?.charAt(0) || userData.email?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-semibold mt-3 text-foreground">{userData.profile?.full_name || userData.email?.split('@')[0] || 'User'}</h2>
            <p className="text-sm text-muted-foreground">{userData.email}</p>
          </div>
        </div>

        {/* Profile Form */}
        <main className="flex-1 px-4 -mt-8 pb-24 space-y-4">
          {/* Badge Summary */}
          <Card className="p-4 cursor-pointer shadow-soft transition-shadow hover:shadow-hover" onClick={() => navigate('/my-rewards')}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Trophy className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-foreground">My rewards</h3>
              </div>
              <div className="flex gap-3 text-xs font-medium text-foreground">
                <span>🥈 {badgeSummary.silver}</span>
                <span>🥉 {badgeSummary.bronze}</span>
                <span>🥇 {badgeSummary.gold}</span>
                <span>⭐ {badgeSummary.master}</span>
              </div>
            </div>
          </Card>

          <Card className="p-5 shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Full name
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <div>
                <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={userData.email || ''}
                  disabled
                  className="h-11 rounded-xl bg-muted"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  Phone number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <div>
                <Label htmlFor="dateOfBirth" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Date of birth
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full mt-2 rounded-full"
                disabled={isSaving}
              >
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save changes'}
              </Button>
            </form>
          </Card>
        </main>

        <BottomNav />
      </div>
    );
  }

  // Desktop layout
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEOHead
        title="My Profile | Lumora"
        description="Manage your profile settings"
      />
      <DashboardHeader />

      {/* Hero */}
      <div className="bg-gradient-hero border-b border-border">
        <div className="container mx-auto max-w-3xl px-4 md:px-6 py-10 flex items-center gap-6">
          <Avatar className="h-24 w-24 ring-4 ring-card shadow-soft">
            <AvatarImage src={userData.profile?.avatar_url || undefined} />
            <AvatarFallback className="bg-primary/10 text-primary text-2xl">
              {userData.profile?.full_name?.charAt(0) || userData.email?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Your account</p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">{userData.profile?.full_name || userData.email?.split('@')[0] || 'User'}</h1>
            <p className="text-sm text-muted-foreground">{userData.email}</p>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="container mx-auto max-w-3xl px-4 md:px-6 py-8 space-y-6">
          {/* Rewards summary */}
          <Card
            className="p-5 flex items-center justify-between cursor-pointer shadow-soft transition-shadow hover:shadow-hover"
            onClick={() => navigate('/my-rewards')}
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">My rewards</h3>
                <p className="text-sm text-muted-foreground">Badges and certificates you&apos;ve earned</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-4 text-sm font-medium text-foreground">
                <span>🥈 {badgeSummary.silver}</span>
                <span>🥉 {badgeSummary.bronze}</span>
                <span>🥇 {badgeSummary.gold}</span>
                <span>⭐ {badgeSummary.master}</span>
                <span>🎓 {badgeSummary.course_complete}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </Card>

          {/* Profile Form */}
          <Card className="p-6 md:p-8 shadow-soft">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Personal details</h2>
            <p className="text-sm text-muted-foreground mt-1">Keep these up to date so your teachers can reach you.</p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label htmlFor="fullName" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Full name
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={userData.email || ''}
                  disabled
                  className="h-11 rounded-xl bg-muted"
                />
                <p className="text-xs text-muted-foreground mt-1.5">Your email is used to sign in and can&apos;t be changed here.</p>
              </div>

              <div>
                <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  Phone number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <div>
                <Label htmlFor="dateOfBirth" className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Date of birth
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="h-11 rounded-xl bg-background"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full md:w-auto md:col-span-2 md:justify-self-end px-8 rounded-full"
                disabled={isSaving}
              >
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save changes'}
              </Button>
            </form>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
