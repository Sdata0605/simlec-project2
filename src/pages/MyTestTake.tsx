import { useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader2, ChevronLeft, ChevronRight, Clock, Upload, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { stripInlineOptions } from '@/lib/stripInlineOptions';
import { convertMathpixToStandard } from '@/components/learning/player/utils/latexNormalizer';
import { isBareFilename, resolveQuestionImageUrl } from '@/lib/imageResolver';

import { useAuth } from '@/contexts/AuthContext';
import {
  useSelfTest, useSelfTestQuestions, useSubmitSelfTest, useUploadSelfTestImage,
  SelfTestQuestion,
} from '@/hooks/useSelfTests';
import { getTier, getTierMessage } from '@/components/tests/PerformanceTierBanner';
import { StateCard } from '@/components/redesign/MyTestTake/StateCard';

type AnswerMap = Record<string, { selected_option?: string; answer_text?: string; answer_image_url?: string }>;

const formatTime = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
    : `${m}:${String(ss).padStart(2, '0')}`;
};

const SilentResolvedImage = ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (!src) { setHasError(true); return; }
    if (isBareFilename(src)) {
      resolveQuestionImageUrl(src).then((url) => {
        if (!url) setHasError(true);
        else setResolvedUrl(url);
        setResolved(true);
      });
    } else {
      setResolvedUrl(src);
      setResolved(true);
    }
  }, [src]);

  if (hasError || !resolved || !resolvedUrl) return null;
  return (
    <img
      src={resolvedUrl}
      alt={alt || ''}
      className="max-w-full w-auto h-auto rounded-md my-2 block"
      onError={() => setHasError(true)}
      {...props}
    />
  );
};

const MathText = ({ text, className }: { text: string; className?: string }) => {
  const normalized = useMemo(() => convertMathpixToStandard(text || ''), [text]);
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={{
          p: ({ children }) => <p className="whitespace-pre-wrap mb-2 last:mb-0">{children}</p>,
          img: ({ node, ...imgProps }: any) => <SilentResolvedImage {...imgProps} />,
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
};

const normalizeOptions = (opts: any): { key: string; text: string }[] => {
  if (!opts) return [];
  if (Array.isArray(opts)) {
    return opts.map((o: any, i: number) => ({
      key: String.fromCharCode(65 + i),
      text: typeof o === 'string' ? o : (o?.text ?? JSON.stringify(o)),
    }));
  }
  if (typeof opts === 'object') {
    return Object.entries(opts).map(([k, v]: [string, any]) => ({
      key: k,
      text: typeof v === 'string' ? v : (v?.text ?? JSON.stringify(v)),
    }));
  }
  return [];
};

const MyTestTake = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: test, isLoading: tLoading } = useSelfTest(id);
  const { data: questions = [], isLoading: qLoading } = useSelfTestQuestions(id);
  const submit = useSubmitSelfTest();
  const upload = useUploadSelfTestImage();

  const [answers, setAnswers] = useState<AnswerMap>({});
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate('/auth');
  }, [authLoading, isAuthenticated, navigate]);

  // Sorted: MCQ first, then written, preserving order_number
  const sorted = useMemo(() => {
    return [...questions].sort((a, b) => {
      if (a.section !== b.section) return a.section === 'mcq' ? -1 : 1;
      return a.order_number - b.order_number;
    });
  }, [questions]);

  // Timer
  useEffect(() => {
    if (!test) return;
    const end = new Date(test.scheduled_at).getTime() + test.duration_minutes * 60_000;
    const tick = () => setSecondsLeft(Math.floor((end - Date.now()) / 1000));
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [test]);

  const doSubmit = async (auto = false) => {
    if (!id || !sorted.length || submittedRef.current) return;
    submittedRef.current = true;
    try {
      const res = await submit.mutateAsync({ selfTestId: id, questions: sorted, answers });
      const tier = getTier(res.percentage);
      const msg = getTierMessage(tier);
      toast[tier === 'good' ? 'success' : tier === 'average' ? 'info' : 'warning' as any](
        msg.title,
        { description: auto ? 'Time is up — answers auto-submitted.' : undefined }
      );
      navigate(`/my-tests/${id}/result`);
    } catch (e) {
      submittedRef.current = false;
    }
  };

  // Auto-submit when timer expires (use absolute end timestamp, not stale secondsLeft)
  useEffect(() => {
    if (!test || test.submitted_at || !sorted.length || submittedRef.current) return;
    const end = new Date(test.scheduled_at).getTime() + test.duration_minutes * 60_000;
    if (Date.now() >= end) {
      doSubmit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, test, sorted.length]);

  if (authLoading || tLoading || qLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  if (!test) {
    return (
      <StateCard
        icon={AlertTriangle}
        title="Test not found"
        text="This test may have been removed."
        buttonLabel="Back to my tests"
        onAction={() => navigate('/my-tests')}
      />
    );
  }

  // Block before window
  const start = new Date(test.scheduled_at).getTime();
  const end = start + test.duration_minutes * 60_000;
  const now = Date.now();
  if (test.submitted_at) {
    navigate(`/my-tests/${id}/result`, { replace: true });
    return null;
  }
  if (now < start) {
    return (
      <StateCard
        icon={Clock}
        title="Your test hasn't started yet"
        text="Come back at your scheduled time. We'll email you a reminder 1 hour before."
        buttonLabel="Back to my tests"
        onAction={() => navigate('/my-tests')}
      />
    );
  }
  if (now > end) {
    return (
      <StateCard
        icon={AlertTriangle}
        tone="destructive"
        title="This test has closed"
        text="The time window for this test is over, so it can't be attempted now."
        buttonLabel="Back to my tests"
        onAction={() => navigate('/my-tests')}
      />
    );
  }

  const q = sorted[idx];
  if (!q) {
    return (
      <StateCard
        icon={AlertTriangle}
        title="No questions yet"
        text="This test doesn't have any questions."
        buttonLabel="Back to my tests"
        onAction={() => navigate('/my-tests')}
      />
    );
  }

  const mcqTotal = sorted.filter((x) => x.section === 'mcq').length;
  const sectionLabel = q.section === 'mcq' ? 'Section A — MCQ' : 'Section B — Written';
  const sectionIdx = q.section === 'mcq' ? idx + 1 : idx + 1 - mcqTotal;
  const sectionTotal = q.section === 'mcq' ? mcqTotal : sorted.length - mcqTotal;

  const ans = answers[q.id] || {};
  const setAns = (patch: Partial<AnswerMap[string]>) =>
    setAnswers((prev) => ({ ...prev, [q.id]: { ...prev[q.id], ...patch } }));

  const onUpload = async (file: File) => {
    if (!id) return;
    try {
      const url = await upload.mutateAsync({ file, selfTestId: id, questionId: q.id });
      setAns({ answer_image_url: url });
      toast.success('Image uploaded');
    } catch {}
  };

  const isLast = idx === sorted.length - 1;
  const opts = normalizeOptions(q.options);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Sticky exam header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border shadow-soft">
        <div className="container max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm md:text-base font-semibold truncate [font-family:var(--font-display)]">{test.title}</p>
            <p className="text-xs text-muted-foreground">
              {sectionLabel} • Q {sectionIdx} of {sectionTotal}
            </p>
          </div>
          <div className={cn(
            'rounded-full px-3.5 py-1.5 font-mono text-sm font-semibold tabular-nums flex items-center gap-2',
            secondsLeft < 60 ? 'bg-destructive text-destructive-foreground' :
            secondsLeft < 300 ? 'bg-warning/20 text-foreground border border-warning/50' :
            'bg-secondary text-secondary-foreground',
          )}>
            <Clock className="h-4 w-4" />
            {formatTime(secondsLeft)}
          </div>
        </div>
        <Progress value={((idx + 1) / sorted.length) * 100} className="h-1 rounded-none" />
      </div>

      <div className="flex-1 container max-w-3xl mx-auto px-4 py-8 w-full">
        <Card className="rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            {q.section === 'mcq' ? (
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">MCQ</span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Written</span>
            )}
            <span className="text-xs text-muted-foreground">{q.marks} {q.marks === 1 ? 'mark' : 'marks'}</span>
          </div>
          <div className="text-lg md:text-xl leading-relaxed text-foreground mb-6 flex gap-3">
            <span className="text-primary font-semibold">Q{idx + 1}.</span>
            <MathText text={stripInlineOptions(q.question_text, q.section === 'mcq' && opts.length > 0)} className="flex-1" />
          </div>

          {q.section === 'mcq' ? (
            <RadioGroup
              value={ans.selected_option || ''}
              onValueChange={(v) => setAns({ selected_option: v })}
              className="space-y-3"
            >
              {opts.map((o) => (
                <Label
                  key={o.key}
                  className={cn(
                    'flex items-start gap-3 rounded-xl border border-border bg-background p-4 cursor-pointer transition hover:border-primary/40 hover:bg-secondary/40',
                    ans.selected_option === o.key && 'border-primary bg-primary/5 ring-1 ring-primary/30',
                  )}
                >
                  <RadioGroupItem value={o.key} className="mt-0.5" />
                  <span className="flex-1 flex gap-2">
                    <span className="font-semibold text-primary">{o.key}.</span>
                    <MathText text={o.text} className="flex-1" />
                  </span>
                </Label>
              ))}
              {opts.length === 0 && (
                <p className="text-sm text-muted-foreground">This question has no options.</p>
              )}
            </RadioGroup>
          ) : (
            <div className="space-y-3">
              <Textarea
                placeholder="Write your answer here..."
                rows={6}
                className="rounded-xl bg-background min-h-[160px]"
                value={ans.answer_text || ''}
                onChange={(e) => setAns({ answer_text: e.target.value })}
              />
              <div className="flex items-center gap-3 flex-wrap">
                <label className="inline-flex">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) onUpload(f);
                      e.target.value = '';
                    }}
                  />
                  <Button asChild variant="outline" size="sm" disabled={upload.isPending} className="rounded-full border-border">
                    <span>
                      {upload.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
                      Upload a photo of your answer
                    </span>
                  </Button>
                </label>
                {ans.answer_image_url && (
                  <a href={ans.answer_image_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-primary underline-offset-4 hover:underline">
                    <ImageIcon className="h-3 w-3" /> View your photo
                  </a>
                )}
              </div>
            </div>
          )}
        </Card>

        {/* Nav */}
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="rounded-full border-border"
          >
            <ChevronLeft className="h-4 w-4 mr-1" /> Previous
          </Button>
          {isLast ? (
            <Button
              onClick={() => doSubmit(false)}
              disabled={submit.isPending}
              className="rounded-full px-6"
            >
              {submit.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Submit test
            </Button>
          ) : (
            <Button onClick={() => setIdx((i) => Math.min(sorted.length - 1, i + 1))} className="rounded-full">
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>
        <p className="text-xs text-center text-muted-foreground mt-4">
          Your answers are saved when you submit, so stay on this tab until you're done.
        </p>
      </div>
    </div>
  );
};

export default MyTestTake;
