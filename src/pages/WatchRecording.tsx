import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AdaptiveVideoPlayer } from '@/components/learning/AdaptiveVideoPlayer';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Calendar, User, Clock, BookOpen } from 'lucide-react';
import { format } from 'date-fns';
import { BottomNav } from '@/components/mobile/BottomNav';

export default function WatchRecording() {
  const { recordingId } = useParams<{ recordingId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoBack = () => {
    // Strategy 1: Use passed referrer path if available
    const referrer = (location.state as any)?.from;
    if (referrer && typeof referrer === 'string' && referrer.startsWith('/')) {
      navigate(referrer);
      return;
    }

    // Strategy 2: Check if we came from the same site
    if (document.referrer && document.referrer.includes(window.location.host)) {
      navigate(-1);
      return;
    }

    // Strategy 3: Default fallback to recordings list
    navigate('/recordings');
  };

  const { data: recording, isLoading, error } = useQuery({
    queryKey: ['recording', recordingId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('class_recordings')
        .select(`
          id,
          duration_seconds,
          available_qualities,
          default_quality,
          processing_status,
          b2_original_path,
          b2_hls_360p_path,
          b2_hls_480p_path,
          b2_hls_720p_path,
          b2_hls_1080p_path,
          cdn_base_url,
          bunny_video_guid,
          scheduled_class:scheduled_classes(
            id,
            scheduled_at,
            subject:popular_subjects(id, name),
            course:courses(id, name),
            teacher:teacher_profiles(id, full_name)
          )
        `)
        .eq('id', recordingId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!recordingId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4">
        <Skeleton className="h-10 w-32 mb-6" />
        <Skeleton className="aspect-video w-full max-w-5xl mx-auto rounded-2xl" />
      </div>
    );
  }

  if (error || !recording) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
          <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BookOpen className="h-6 w-6" />
          </span>
          <h3 className="text-base font-semibold text-foreground">We couldn't find this recording</h3>
          <p className="mt-1 text-sm text-muted-foreground">It may have been moved or removed.</p>
          <Button className="mt-6 rounded-full" onClick={handleGoBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const scheduledClass = recording.scheduled_class as any;
  const subjectName = scheduledClass?.subject?.name || 'Class recording';
  const courseName = scheduledClass?.course?.name || '';
  const teacherName = scheduledClass?.teacher?.full_name || '';
  const scheduledAt = scheduledClass?.scheduled_at;

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return '';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins} min`;
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border bg-card/80 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={handleGoBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg md:text-xl font-semibold truncate text-foreground">{subjectName}</h1>
            <p className="text-sm text-muted-foreground truncate">{courseName}</p>
          </div>
          {recording.available_qualities && (
            <div className="hidden sm:flex gap-1">
              {(recording.available_qualities as string[]).map(q => (
                <span key={q} className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground uppercase text-[11px]">
                  {q}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Video Player */}
          {['ready', 'uploaded'].includes(recording.processing_status || '') ? (
            <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-soft">
              <AdaptiveVideoPlayer
                recordingId={recording.id}
                title={subjectName}
                recordingData={recording}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card shadow-soft aspect-video flex items-center justify-center bg-gradient-card">
              <div className="px-6 text-center">
                <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-6 w-6" />
                </span>
                <h3 className="text-base font-semibold text-foreground">Almost ready</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  This recording is still being prepared. Check back in a little while.
                </p>
              </div>
            </div>
          )}

          {/* Recording Details */}
          <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Subject</p>
                  <p className="text-sm font-medium text-foreground truncate">{subjectName}</p>
                </div>
              </div>
              {teacherName && (
                <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <User className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Teacher</p>
                    <p className="text-sm font-medium text-foreground truncate">{teacherName}</p>
                  </div>
                </div>
              )}
              {scheduledAt && (
                <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Recorded on</p>
                    <p className="text-sm font-medium text-foreground">{format(new Date(scheduledAt), 'MMM d, yyyy')}</p>
                  </div>
                </div>
              )}
              {recording.duration_seconds && (
                <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Length</p>
                    <p className="text-sm font-medium text-foreground">{formatDuration(recording.duration_seconds)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
