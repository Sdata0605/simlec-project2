import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useUserRecordings, useRecordingCourses, useRecordingSubjects, useRecordingChapters, useRecordingTopics } from '@/hooks/useUserRecordings';
import { useVideoWatchProgress } from '@/hooks/useClassRecordings';
import { format, startOfDay, endOfDay, subDays, startOfWeek, startOfMonth } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import {
  Video,
  Search,
  Calendar as CalendarIcon,
  Clock,
  Play,
  User,
  BookOpen,
  Filter,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

const formatDuration = (seconds: number | null) => {
  if (!seconds) return '-';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins} min`;
};

type DatePreset = 'all' | 'today' | 'week' | 'month';

const DATE_PRESET_LABELS: Record<DatePreset, string> = {
  all: 'All time',
  today: 'Today',
  week: 'This week',
  month: 'This month',
};

export default function Recordings() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [datePreset, setDatePreset] = useState<DatePreset>('all');
  const [dateFrom, setDateFrom] = useState<Date | undefined>();
  const [dateTo, setDateTo] = useState<Date | undefined>();
  const [groupBy, setGroupBy] = useState<'none' | 'subject' | 'course' | 'date'>('subject');

  // Calculate date range based on preset
  const effectiveDateRange = useMemo(() => {
    const now = new Date();
    switch (datePreset) {
      case 'today':
        return { from: startOfDay(now), to: endOfDay(now) };
      case 'week':
        return { from: startOfWeek(now), to: endOfDay(now) };
      case 'month':
        return { from: startOfMonth(now), to: endOfDay(now) };
      default:
        return { from: dateFrom, to: dateTo };
    }
  }, [datePreset, dateFrom, dateTo]);

  const { data: recordings, isLoading } = useUserRecordings({
    courseId: courseFilter !== 'all' ? courseFilter : undefined,
    subjectId: subjectFilter !== 'all' ? subjectFilter : undefined,
    chapterId: chapterFilter !== 'all' ? chapterFilter : undefined,
    topicId: topicFilter !== 'all' ? topicFilter : undefined,
    dateFrom: effectiveDateRange.from,
    dateTo: effectiveDateRange.to,
    search: searchQuery,
  });

  const { data: courses } = useRecordingCourses();
  const { data: subjects } = useRecordingSubjects();
  const { data: chapters } = useRecordingChapters(subjectFilter !== 'all' ? subjectFilter : undefined);
  const { data: topics } = useRecordingTopics(chapterFilter !== 'all' ? chapterFilter : undefined);

  // Group recordings
  const groupedRecordings = useMemo(() => {
    if (!recordings) return {};

    if (groupBy === 'none') {
      return { 'All Recordings': recordings };
    }

    return recordings.reduce((groups, recording) => {
      let key = 'Other';

      switch (groupBy) {
        case 'subject':
          // Support both topic-based and class-based recordings
          key = (recording as any).subject?.name ||
                recording.scheduled_class?.subject ||
                'No Subject';
          break;
        case 'course':
          key = (recording as any).course?.name ||
                recording.scheduled_class?.course?.name ||
                'No Course';
          break;
        case 'date':
          const dateStr = recording.scheduled_class?.scheduled_at || recording.created_at;
          key = dateStr
            ? format(new Date(dateStr), 'MMMM d, yyyy')
            : 'Unknown Date';
          break;
      }

      if (!groups[key]) groups[key] = [];
      groups[key].push(recording);
      return groups;
    }, {} as Record<string, typeof recordings>);
  }, [recordings, groupBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setCourseFilter('all');
    setSubjectFilter('all');
    setChapterFilter('all');
    setTopicFilter('all');
    setDatePreset('all');
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const hasActiveFilters = searchQuery || courseFilter !== 'all' || subjectFilter !== 'all' || chapterFilter !== 'all' || topicFilter !== 'all' || datePreset !== 'all' || dateFrom || dateTo;

  return (
    <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <DashboardHeader />

      {/* Hero */}
      <div className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-none">
        <div className="container mx-auto px-4 py-8 md:py-10 flex items-center gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
            <Video className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Class recordings</p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">My recordings</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Missed a class or want a recap? Watch it here any time.
            </p>
            {recordings && (
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground mt-3">
                {recordings.length} recording{recordings.length !== 1 ? 's' : ''} available
              </span>
            )}
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-6 md:py-8 space-y-6">
        {/* Filters */}
        <Card className="rounded-2xl border border-border bg-card shadow-soft p-4 md:p-5">
          <CardContent className="p-0 space-y-4">
            {/* Search and Primary Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by subject, course or teacher"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 rounded-full bg-background h-10"
                  />
                </div>
              </div>

              <Select value={courseFilter} onValueChange={setCourseFilter}>
                <SelectTrigger className="w-full sm:w-[180px] rounded-full bg-background h-10">
                  <SelectValue placeholder="All courses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All courses</SelectItem>
                  {courses?.map(course => (
                    <SelectItem key={course.id} value={course.id}>{course.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={subjectFilter} onValueChange={(v) => {
                setSubjectFilter(v);
                setChapterFilter('all');
                setTopicFilter('all');
              }}>
                <SelectTrigger className="w-full sm:w-[180px] rounded-full bg-background h-10">
                  <SelectValue placeholder="All subjects" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All subjects</SelectItem>
                  {subjects?.map(subject => (
                    <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {subjectFilter !== 'all' && chapters && chapters.length > 0 && (
                <Select value={chapterFilter} onValueChange={(v) => {
                  setChapterFilter(v);
                  setTopicFilter('all');
                }}>
                  <SelectTrigger className="w-full sm:w-[180px] rounded-full bg-background h-10">
                    <SelectValue placeholder="All chapters" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All chapters</SelectItem>
                    {chapters?.map(chapter => (
                      <SelectItem key={chapter.id} value={chapter.id}>
                        Ch {chapter.chapter_number}: {chapter.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {chapterFilter !== 'all' && topics && topics.length > 0 && (
                <Select value={topicFilter} onValueChange={setTopicFilter}>
                  <SelectTrigger className="w-full sm:w-[180px] rounded-full bg-background h-10">
                    <SelectValue placeholder="All topics" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All topics</SelectItem>
                    {topics?.map(topic => (
                      <SelectItem key={topic.id} value={topic.id}>
                        {topic.topic_number}. {topic.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Date Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-2">
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                Date
              </span>

              <div className="inline-flex rounded-full border border-border bg-background p-1">
                {(['all', 'today', 'week', 'month'] as DatePreset[]).map((preset) => (
                  <Button
                    key={preset}
                    variant={datePreset === preset && !dateFrom ? 'default' : 'ghost'}
                    size="sm"
                    className="rounded-full h-8 px-3"
                    onClick={() => {
                      setDatePreset(preset);
                      setDateFrom(undefined);
                      setDateTo(undefined);
                    }}
                  >
                    {DATE_PRESET_LABELS[preset]}
                  </Button>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={cn('rounded-full border-border', dateFrom && 'bg-primary/10 text-primary border-primary/30')}
                    >
                      {dateFrom ? format(dateFrom, 'MMM d') : 'From'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateFrom}
                      onSelect={(date) => {
                        setDateFrom(date);
                        setDatePreset('all');
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <span className="text-muted-foreground">-</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={cn('rounded-full border-border', dateTo && 'bg-primary/10 text-primary border-primary/30')}
                    >
                      {dateTo ? format(dateTo, 'MMM d') : 'To'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateTo}
                      onSelect={(date) => {
                        setDateTo(date);
                        setDatePreset('all');
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="rounded-full text-primary ml-0 sm:ml-auto w-full sm:w-auto">
                  <X className="h-4 w-4 mr-1" />
                  Clear filters
                </Button>
              )}
            </div>

            {/* Group By */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pt-4 border-t border-border">
              <span className="text-sm text-muted-foreground">Group by</span>
              <Select value={groupBy} onValueChange={(v) => setGroupBy(v as typeof groupBy)}>
                <SelectTrigger className="w-full sm:w-[150px] rounded-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="subject">Subject</SelectItem>
                  <SelectItem value="course">Course</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Recordings Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : !recordings || recordings.length === 0 ? (
          <Card className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
              <Video className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-2">No recordings yet</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {hasActiveFilters
                ? 'Nothing matches these filters. Try widening them.'
                : 'Your class recordings will show up here soon after each class.'}
            </p>
            {hasActiveFilters && (
              <Button variant="outline" className="mt-4 rounded-full border-border" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </Card>
        ) : (
          <div className="space-y-5 md:space-y-8">
            {Object.entries(groupedRecordings).map(([groupName, groupRecordings]) => (
              <div key={groupName}>
                {groupBy !== 'none' && (
                  <div className="flex items-center gap-2 mb-4">
                    {groupBy === 'subject' && <BookOpen className="h-5 w-5 text-primary" />}
                    {groupBy === 'course' && <Video className="h-5 w-5 text-primary" />}
                    {groupBy === 'date' && <CalendarIcon className="h-5 w-5 text-primary" />}
                    <h2 className="text-xl md:text-2xl font-semibold text-foreground">{groupName}</h2>
                    <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground ml-2">
                      {groupRecordings.length}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {groupRecordings.map((recording) => (
                    <RecordingCard
                      key={recording.id}
                      recording={recording}
                      onClick={() => navigate(`/watch/${recording.id}`)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}

// Recording Card Component
function RecordingCard({
  recording,
  onClick
}: {
  recording: any;
  onClick: () => void;
}) {
  const { data: progress } = useVideoWatchProgress(recording.id);

  const watchPercentage = progress?.progress_percent || 0;
  const isCompleted = watchPercentage >= 90;

  return (
    <Card
      className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover overflow-hidden cursor-pointer group hover:border-primary/40"
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-card flex items-center justify-center">
        <Video className="h-12 w-12 text-primary/40 group-hover:scale-110 transition-transform" />

        {/* Duration Badge */}
        {recording.duration_seconds && (
          <Badge className="absolute bottom-2 right-2 rounded-full bg-foreground/80 text-background text-[11px]">
            <Clock className="h-3 w-3 mr-1" />
            {formatDuration(recording.duration_seconds)}
          </Badge>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 group-hover:bg-foreground/15 transition-colors">
          <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-soft flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-90 group-hover:scale-100">
            <Play className="h-6 w-6 ml-1" />
          </div>
        </div>

        {/* Progress Bar */}
        {watchPercentage > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-foreground/20">
            <div
              className={cn(
                "h-full transition-all",
                isCompleted ? "bg-accent" : "bg-primary"
              )}
              style={{ width: `${Math.min(watchPercentage, 100)}%` }}
            />
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Title - Support both types */}
        <h3 className="text-base font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {(recording as any).recording_title ||
           (recording as any).topic?.title ||
           recording.scheduled_class?.subject ||
           'Untitled recording'}
        </h3>

        {/* Subject for topic recordings */}
        {(recording as any).subject?.name && (
          <p className="text-sm text-muted-foreground line-clamp-1 mb-1">
            {(recording as any).subject.name}
          </p>
        )}

        {/* Course */}
        {((recording as any).course?.name || recording.scheduled_class?.course?.name) && (
          <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
            {(recording as any).course?.name || recording.scheduled_class?.course?.name}
          </p>
        )}

        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
          {recording.scheduled_class?.teacher?.full_name && (
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {recording.scheduled_class.teacher.full_name}
            </span>
          )}
          {(recording.scheduled_class?.scheduled_at || recording.created_at) && (
            <span className="flex items-center gap-1">
              <CalendarIcon className="h-3 w-3" />
              {format(new Date(recording.scheduled_class?.scheduled_at || recording.created_at!), 'MMM d')}
            </span>
          )}
        </div>

        {/* Quality Badges */}
        {recording.available_qualities && recording.available_qualities.length > 0 && (
          <div className="flex gap-1 mt-3 flex-wrap">
            {recording.available_qualities.slice(0, 3).map((q: string) => (
              <span key={q} className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                {q}
              </span>
            ))}
            {recording.available_qualities.length > 3 && (
              <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                +{recording.available_qualities.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Watch Status */}
        {watchPercentage > 0 && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            {isCompleted ? (
              <Badge variant="default" className="rounded-full bg-accent text-accent-foreground">
                Watched
              </Badge>
            ) : (
              <span className="text-xs text-muted-foreground">
                {Math.round(watchPercentage)}% watched
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
