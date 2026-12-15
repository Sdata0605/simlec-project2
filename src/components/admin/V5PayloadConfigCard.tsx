import { useState, useEffect, useMemo, type ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Cpu, Info, Upload, Sparkles } from "lucide-react";

export type LlmProvider = "freellm" | "openrouter" | "opusmax" | "local";

export interface V5LlmRouting {
  chunker: LlmProvider;
  director: LlmProvider;
  manim_renderer: LlmProvider;
  hyperframes_renderer: LlmProvider;
  prompt_enhancer: LlmProvider;
  coverage_check: LlmProvider;
  repair_planner: LlmProvider;
}

export interface V5PayloadConfig {
  grade: string;
  pipeline_version: "v5_full_content";
  avatar_language: "english";
  dry_run: boolean;
  skip_wan: boolean; // Skip AI Video Gen
  skip_avatar: boolean; // Skip Avatar
  audio_only: boolean; // Audio Only Reel
  reel_with_avatar: boolean; // Reel With Avatar
  story_mode: boolean; // Story Mode Reel (needs Reel With Avatar)
  no_quiz: boolean; // Full Content Mode (NO QUIZ)
  walkthrough_mode: boolean; // Walkthrough / Explainer Mode
  pause_before_avatar: boolean; // Pause Before Avatar
  target_languages: string[]; // Multi-Language Dubbing
  question_mode: boolean;
  explain_steps: boolean;
  enrichment_level: "off" | "light" | "standard" | "deep";
  tts_engine: "" | "sarvam";
  sarvam_model: "v4" | "v3";
  avatar_speaker: string;
  avatar_id: string;
  avatar_engine: "" | "heygem" | "musetalk";
  ocr_provider: "local" | "datalab";
  image_provider: "gemini" | "gpu" | "studio";
  image_model: "flux_dev" | "hidream_o1" | "flux_schnell";
  video_provider: "ltx" | "kie";
  llm_routing: V5LlmRouting;
}

export const DEFAULT_V5_CONFIG: V5PayloadConfig = {
  grade: "9",
  pipeline_version: "v5_full_content",
  avatar_language: "english",
  dry_run: false,
  skip_wan: false,
  skip_avatar: false,
  audio_only: false,
  reel_with_avatar: false,
  story_mode: false,
  no_quiz: false,
  walkthrough_mode: false,
  pause_before_avatar: false,
  target_languages: [],
  question_mode: true,
  explain_steps: true,
  enrichment_level: "off",
  tts_engine: "",
  sarvam_model: "v4",
  avatar_speaker: "kalpit_en_edtech",
  avatar_id: "",
  avatar_engine: "heygem",
  ocr_provider: "local",
  image_provider: "gpu",
  image_model: "flux_dev",
  video_provider: "kie",
  llm_routing: {
    chunker: "local",
    director: "local",
    manim_renderer: "openrouter",
    hyperframes_renderer: "openrouter",
    prompt_enhancer: "local",
    coverage_check: "local",
    repair_planner: "local",
  },
};

interface Props {
  subjectId?: string;
  subjectName: string;
  onChange: (config: V5PayloadConfig) => void;
}

interface Option<T extends string> {
  value: T;
  label: string;
  disabled?: boolean;
}

const HELP = "text-xs text-muted-foreground";
const DEFAULT_SENTINEL = "__default";

const OCR_OPTIONS: Option<V5PayloadConfig["ocr_provider"]>[] = [
  { value: "local", label: "Free (Local Marker API)" },
  { value: "datalab", label: "Paid (Datalab API)" },
];

const VIDEO_PROVIDER_OPTIONS: Option<V5PayloadConfig["video_provider"]>[] = [
  { value: "kie", label: "Kie.ai (WAN - High Quality)" },
  { value: "ltx", label: "LTX Video (Fast/Experimental)" },
];

const IMAGE_PROVIDER_OPTIONS: Option<V5PayloadConfig["image_provider"]>[] = [
  { value: "gemini", label: "Gemini (Cloud)" },
  { value: "gpu", label: "Local GPU (FLUX / HiDream — Default)" },
  { value: "studio", label: "Imagination Studio (Qwen-Image, as in Mythology)" },
];

const IMAGE_MODEL_OPTIONS: Option<V5PayloadConfig["image_model"]>[] = [
  { value: "flux_dev", label: "FLUX Dev (Best Quality)" },
  { value: "hidream_o1", label: "HiDream O1 (Creative)" },
  { value: "flux_schnell", label: "FLUX Schnell (Fast)" },
];

const AVATAR_LANGUAGE_OPTIONS: Option<string>[] = [
  { value: "english", label: "English (Voice Clone)" },
  { value: "hindi", label: "Hindi", disabled: true },
  { value: "bengali", label: "Bengali", disabled: true },
  { value: "gujarati", label: "Gujarati", disabled: true },
  { value: "kannada", label: "Kannada", disabled: true },
  { value: "malayalam", label: "Malayalam", disabled: true },
  { value: "marathi", label: "Marathi", disabled: true },
  { value: "odia", label: "Odia", disabled: true },
  { value: "punjabi", label: "Punjabi", disabled: true },
  { value: "tamil", label: "Tamil", disabled: true },
  { value: "telugu", label: "Telugu", disabled: true },
  { value: "assamese", label: "Assamese (অসমীয়া)", disabled: true },
];

const DUBBING_LANGUAGES: { value: string; label: string }[] = [
  { value: "hindi", label: "Hindi" },
  { value: "bengali", label: "Bengali" },
  { value: "gujarati", label: "Gujarati" },
  { value: "kannada", label: "Kannada" },
  { value: "malayalam", label: "Malayalam" },
  { value: "marathi", label: "Marathi" },
  { value: "odia", label: "Odia" },
  { value: "punjabi", label: "Punjabi" },
  { value: "tamil", label: "Tamil" },
  { value: "telugu", label: "Telugu" },
  { value: "assamese", label: "Assamese" },
];

const ENRICHMENT_OPTIONS: Option<V5PayloadConfig["enrichment_level"]>[] = [
  { value: "off", label: "None (topics stay short)" },
  { value: "light", label: "A few (up to 3)" },
  { value: "standard", label: "Some (up to 6)" },
  { value: "deep", label: "More (up to 10)" },
];

const SARVAM_MODEL_OPTIONS: Option<V5PayloadConfig["sarvam_model"]>[] = [
  { value: "v4", label: "Bulbul v4 Flash" },
  { value: "v3", label: "Bulbul v3" },
];

const AVATAR_OPTIONS: Option<string>[] = [
  { value: "avatar_052f3b6b", label: "jee v3" },
  { value: "avatar_d1b9595d", label: "jee v2" },
  { value: "avatar_1993ab44", label: "jee" },
  { value: "avatar_54728fb4", label: "mythology" },
  { value: "avatar_382a332b", label: "patinga v2" },
  { value: "avatar_711fcbcf", label: "pattinga" },
  { value: "avatar_e5266ad7", label: "i12660canary2" },
  { value: "avatar_74a41981", label: "science 3" },
  { value: "avatar_6b96dc0c", label: "maths" },
  { value: "avatar_7185e372", label: "accountency" },
  { value: "avatar_b646f657", label: "so sci 3" },
  { value: "avatar_83c30c6b", label: "social science avatar 2" },
  { value: "avatar_5ab07dea", label: "social science avatar" },
  { value: "avatar_947bb537", label: "maths avatar" },
  { value: "avatar_877c54be", label: "science avatar" },
];

const LLM_OPTIONS: Option<LlmProvider>[] = [
  { value: "opusmax", label: "OpusMax" },
  { value: "freellm", label: "FreeLLMAPI" },
  { value: "openrouter", label: "OpenRouter" },
  { value: "local", label: "Local Ollama" },
];

const LLM_COMPONENTS: { key: keyof V5LlmRouting; label: string }[] = [
  { key: "chunker", label: "Chunker" },
  { key: "director", label: "Director" },
  { key: "manim_renderer", label: "Manim Renderer" },
  { key: "hyperframes_renderer", label: "HyperFrames Renderer" },
  { key: "prompt_enhancer", label: "Prompt Enhancer" },
];

const SET_ALL_BUTTONS: { value: LlmProvider; label: string }[] = [
  { value: "local", label: "All Ollama" },
  { value: "freellm", label: "All FreeLLM" },
  { value: "openrouter", label: "All OpenRouter" },
];

const SARVAM_VOICE_PAIRS: string[] = [
  "aditi_en_stories=Aditi — stories",
  "amelia_en_conversational=Amelia — conversational",
  "aparna_en_companion=Aparna — companion",
  "aparna_en_edtech=Aparna — edtech",
  "ashwin_en_sports=Ashwin — sports",
  "ashwin_en_sports_energetic=Ashwin — sports energetic",
  "chandrika_en_stories=Chandrika — stories",
  "dev_en_conversational=Dev (M) — conversational",
  "dev_en_recovery=Dev (M) — recovery",
  "deven_en_conversation=Deven — conversation",
  "girish_en_devotional=Girish — devotional",
  "girish_en_documentary=Girish — documentary",
  "ishita_en_customer=Ishita (F) — customer",
  "ishita_en_medical=Ishita (F) — medical",
  "ishita_en_numbers=Ishita (F) — numbers",
  "ishita_en_social=Ishita (F) — social",
  "ishita_en_stories=Ishita (F) — stories",
  "kalpit_en_edtech=Kalpit — edtech",
  "nachiket_en_ads=Nachiket — ads",
  "neha_en_customer=Neha (F) — customer",
  "neha_en_latenight=Neha (F) — latenight",
  "nupur_en_kids=Nupur — kids",
  "ojas_en_social=Ojas — social",
  "payal_en_edtech=Payal — edtech",
  "ritu_en_edtech=Ritu (F) — edtech",
  "ritu_en_latenight=Ritu (F) — latenight",
  "ritu_en_medical=Ritu (F) — medical",
  "ritu_en_reels=Ritu (F) — reels",
  "rohan_en_recovery=Rohan (M) — recovery",
  "roopa_en_conversational=Roopa (F) — conversational",
  "rustom_en_suspense=Rustom — suspense",
  "sanchita_en_companion=Sanchita — companion",
  "sanchita_en_insurance=Sanchita — insurance",
  "sanchita_en_market=Sanchita — market",
  "sanchita_en_recovery=Sanchita — recovery",
  "sanchita_en_social=Sanchita — social",
  "sarang_en_narration=Sarang — narration",
  "shabana_en_edtech=Shabana — edtech",
  "shalini_en_companion=Shalini — companion",
  "shalini_en_customer=Shalini — customer",
  "shubh_en_ads=Shubh (M) — ads",
  "shubh_en_audiobook=Shubh (M) — audiobook",
  "shubh_en_narration=Shubh (M) — narration",
  "shubh_en_narration_gentle=Shubh (M) — narration gentle",
  "shubh_en_numbers=Shubh (M) — numbers",
  "shubh_en_recovery=Shubh (M) — recovery",
  "shubh_en_sports=Shubh (M) — sports",
  "simran_en_ads=Simran (F) — ads",
  "simran_en_automobile=Simran (F) — automobile",
  "simran_en_conversation=Simran (F) — conversation",
  "simran_en_customer=Simran (F) — customer",
  "simran_en_edtech=Simran (F) — edtech",
  "simran_en_edtech_bot=Simran (F) — edtech bot",
  "simran_en_narration=Simran (F) — narration",
  "simran_en_recovery=Simran (F) — recovery",
  "simran_en_sales=Simran (F) — sales",
  "simran_en_therapist=Simran (F) — therapist",
  "sophia_en_conversational=Sophia — conversational",
  "sunny_en_social=Sunny (M) — social",
  "varun_en_ads=Varun (M) — ads",
  "varun_en_suspense=Varun (M) — suspense",
  "zarina_en_conversation=Zarina — conversation",
  "ishita_enhi_companion=Ishita (F) — companion [enhi]",
  "ishita_enhi_customer=Ishita (F) — customer [enhi]",
  "ishita_enhi_customer_expressive=Ishita (F) — customer expressive [enhi]",
  "sanchita_enhi_companion=Sanchita — companion [enhi]",
  "shalini_enhi_companion=Shalini — companion [enhi]",
  "shalini_enhi_customer=Shalini — customer [enhi]",
  "shubh_enhi_ads=Shubh (M) — ads [enhi]",
  "shubh_enhi_banking=Shubh (M) — banking [enhi]",
  "shubh_enhi_companion=Shubh (M) — companion [enhi]",
  "simran_enhi_banking_expressive=Simran (F) — banking expressive [enhi]",
  "simran_enhi_companion=Simran (F) — companion [enhi]",
  "simran_enhi_customer=Simran (F) — customer [enhi]",
  "sunny_enhi_customer=Sunny (M) — customer [enhi]",
];

const SARVAM_VOICES: Option<string>[] = SARVAM_VOICE_PAIRS.map((pair) => {
  const idx = pair.indexOf("=");
  return { value: pair.slice(0, idx), label: pair.slice(idx + 1) };
});

/** A titled group that mirrors a dashboard section. */
function Block({ title, description, icon, children }: { title: string; description?: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <section className="space-y-4 rounded-md border p-4">
      <div className="space-y-1">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          {icon}
          {title}
        </h3>
        {description && <p className={HELP}>{description}</p>}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

interface SimpleSelectProps<T extends string> {
  label: string;
  help?: string;
  value: T;
  options: Option<T>[];
  disabled?: boolean;
  onValueChange: (value: T) => void;
}

function SimpleSelect<T extends string>({ label, help, value, options, disabled, onValueChange }: SimpleSelectProps<T>) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Select
        value={value}
        disabled={disabled}
        onValueChange={(v) => {
          const match = options.find((o) => o.value === v);
          if (match && !match.disabled) onValueChange(match.value);
        }}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {help && <p className={HELP}>{help}</p>}
    </div>
  );
}

interface SwitchRowProps {
  id: string;
  label: string;
  help: string;
  checked: boolean;
  disabled?: boolean;
  badge?: string;
  onCheckedChange: (v: boolean) => void;
}

function SwitchRow({ id, label, help, checked, disabled, badge, onCheckedChange }: SwitchRowProps) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-md border p-3">
      <div className="space-y-1">
        <Label htmlFor={id} className="flex items-center gap-2">
          {label}
          {badge && <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">{badge}</span>}
        </Label>
        <p className={HELP}>{help}</p>
      </div>
      <Switch id={id} checked={checked} disabled={disabled} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export function V5PayloadConfigCard({ subjectName, onChange }: Props) {
  const [config, setConfig] = useState<V5PayloadConfig>(DEFAULT_V5_CONFIG);
  const [voiceFilter, setVoiceFilter] = useState<string>("");

  useEffect(() => {
    onChange(config);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  const update = <K extends keyof V5PayloadConfig>(key: K, value: V5PayloadConfig[K]) =>
    setConfig((prev) => ({ ...prev, [key]: value }));

  const updateRouting = (key: keyof V5LlmRouting, value: LlmProvider) =>
    setConfig((prev) => ({ ...prev, llm_routing: { ...prev.llm_routing, [key]: value } }));

  const setAllRouting = (value: LlmProvider) =>
    setConfig((prev) => ({
      ...prev,
      llm_routing: {
        chunker: value,
        director: value,
        manim_renderer: value,
        hyperframes_renderer: value,
        prompt_enhancer: value,
        coverage_check: value,
        repair_planner: value,
      },
    }));

  const toggleLanguage = (lang: string, on: boolean) =>
    setConfig((prev) => ({
      ...prev,
      target_languages: on
        ? [...prev.target_languages.filter((l) => l !== lang), lang]
        : prev.target_languages.filter((l) => l !== lang),
    }));

  const filteredVoices = useMemo(() => {
    const q = voiceFilter.trim().toLowerCase();
    if (!q) return SARVAM_VOICES;
    return SARVAM_VOICES.filter(
      (v) => v.label.toLowerCase().includes(q) || v.value.toLowerCase().includes(q),
    );
  }, [voiceFilter]);

  const isSarvam = config.tts_engine === "sarvam";
  const avatarOptions: Option<string>[] = [
    { value: DEFAULT_SENTINEL, label: "Default (server reference audio)" },
    ...AVATAR_OPTIONS,
  ];
  const engineOptions: Option<"__default" | "heygem" | "musetalk">[] = [
    { value: "__default", label: "Default (HeyGem, or the job's own)" },
    { value: "heygem", label: "HeyGem" },
    { value: "musetalk", label: "MuseTalk" },
  ];
  const engineValue: "__default" | "heygem" | "musetalk" =
    config.avatar_engine === "" ? "__default" : config.avatar_engine;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Full Content v5 — Video Settings</CardTitle>
        <CardDescription>
          Every option from the dashboard. Settings apply to every V5 video in this run.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Submit New Job */}
        <Block title="Submit New Job" icon={<Upload className="h-4 w-4" />}>
          <div className="space-y-1.5 md:col-span-2">
            <Label>Upload File (PDF, Word, or Markdown)</Label>
            <div className="flex items-center gap-2 rounded-md border border-dashed p-3 text-xs text-muted-foreground">
              <Upload className="h-4 w-4" /> Uses this subject's uploaded document.
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="v5-subject">Subject</Label>
            <Input id="v5-subject" value={subjectName} disabled />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="v5-grade">Grade</Label>
            <Input
              id="v5-grade"
              value={config.grade}
              onChange={(e) => update("grade", e.target.value)}
              placeholder="e.g. 10, 11, 12"
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="v5-pipeline">Pipeline Version</Label>
            <Input id="v5-pipeline" value="📚 Full Content v5 (audio narration, full-screen pages, question videos)" disabled />
          </div>
          <SimpleSelect
            label="OCR Provider"
            value={config.ocr_provider}
            options={OCR_OPTIONS}
            onValueChange={(v) => update("ocr_provider", v)}
          />
          <SimpleSelect
            label="Video Generation Provider"
            value={config.video_provider}
            options={VIDEO_PROVIDER_OPTIONS}
            onValueChange={(v) => update("video_provider", v)}
          />
          <SimpleSelect
            label="Image Generation Provider"
            value={config.image_provider}
            options={IMAGE_PROVIDER_OPTIONS}
            onValueChange={(v) => update("image_provider", v)}
          />
          {config.image_provider === "gpu" && (
            <SimpleSelect
              label="GPU Image Model"
              value={config.image_model}
              options={IMAGE_MODEL_OPTIONS}
              onValueChange={(v) => update("image_model", v)}
            />
          )}
          <div className="md:col-span-2 grid grid-cols-1 gap-3 md:grid-cols-2">
            <SwitchRow
              id="v5-dry"
              label="Dry Run"
              help="Writes scripts only and makes no video."
              checked={config.dry_run}
              onCheckedChange={(v) => update("dry_run", v)}
            />
            <SwitchRow
              id="v5-skip-wan"
              label="Skip AI Video Gen"
              help="Skips the AI video clips."
              checked={config.skip_wan}
              onCheckedChange={(v) => update("skip_wan", v)}
            />
            <SwitchRow
              id="v5-skip-avatar"
              label="Skip Avatar"
              help="No presenter in the video."
              checked={config.skip_avatar}
              onCheckedChange={(v) => update("skip_avatar", v)}
            />
            <SwitchRow
              id="v5-audio-only"
              label="📱 Audio Only Reel"
              help="Audio reel without video."
              checked={config.audio_only}
              onCheckedChange={(v) => update("audio_only", v)}
            />
            <SwitchRow
              id="v5-reel-avatar"
              label="🎭 Reel With Avatar"
              help="Adds the presenter to the reel."
              checked={config.reel_with_avatar}
              onCheckedChange={(v) =>
                setConfig((prev) => ({ ...prev, reel_with_avatar: v, story_mode: v ? prev.story_mode : false }))
              }
            />
          </div>
        </Block>

        {/* Select options */}
        <Block
          title="Select options to customize the job processing."
          icon={<Sparkles className="h-4 w-4" />}
        >
          <div className="md:col-span-2">
            <SwitchRow
              id="v5-story"
              label="📖 Story Mode Reel"
              badge="NEW"
              help="Generates a 2–3 min motivational story reel (9:16). Works with Reel With Avatar only."
              checked={config.story_mode}
              disabled={!config.reel_with_avatar}
              onCheckedChange={(v) => update("story_mode", v)}
            />
          </div>
          <div className="md:col-span-2">
            <SwitchRow
              id="v5-nq"
              label="📄 Full Content Mode"
              badge="NO QUIZ"
              help="Complete presentation with all content and no quiz sections. One final_presentation.mp4."
              checked={config.no_quiz}
              onCheckedChange={(v) => update("no_quiz", v)}
            />
          </div>
          <div className="md:col-span-2 space-y-3 rounded-md border p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  📚 Full Content v5
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">NEW</span>
                </Label>
                <p className={HELP}>
                  Audio narration with full-screen pages. One video per topic and one per question. English only.
                  Use Dry run to see the plan and scripts without making video.
                </p>
              </div>
              <Switch checked disabled aria-label="Full Content v5 is always on in this tab" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SwitchRow
                id="v5-question"
                label="Question videos"
                help="Make one video per question."
                checked={config.question_mode}
                onCheckedChange={(v) => update("question_mode", v)}
              />
              <SwitchRow
                id="v5-steps"
                label="Explain steps"
                help="Walk through each solution step."
                checked={config.explain_steps}
                onCheckedChange={(v) => update("explain_steps", v)}
              />
              <div className="md:col-span-2 space-y-1.5">
                <Label>Extra examples</Label>
                <Select value={config.enrichment_level} onValueChange={(v) => {
                  const m = ENRICHMENT_OPTIONS.find((o) => o.value === v);
                  if (m) update("enrichment_level", m.value);
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ENRICHMENT_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <SwitchRow
              id="v5-walkthrough"
              label="🚀 Walkthrough / Explainer Mode"
              help="STEP-BY-STEP + CINEMATIC B-ROLL. Product walkthrough or SaaS explainer."
              checked={config.walkthrough_mode}
              onCheckedChange={(v) => update("walkthrough_mode", v)}
            />
          </div>
          <div className="md:col-span-2 rounded-md border p-3 text-sm">
            <p className="font-medium">🎬 Script Video</p>
            <p className={HELP}>For a finished shooting script. It has its own page on the dashboard, not part of V5.</p>
          </div>
          <div className="md:col-span-2 rounded-md border p-3 text-sm">
            <p className="font-medium">🪔 Mythology Story</p>
            <p className={HELP}>Purana-style stories. It has its own page on the dashboard, not part of V5.</p>
          </div>
          <div className="md:col-span-2">
            <SwitchRow
              id="v5-pause"
              label="⏸ Pause Before Avatar"
              badge="REVIEW PRESENTATION.JSON FIRST"
              help="Pipeline stops after saving presentation.json. Continue from the job card when satisfied."
              checked={config.pause_before_avatar}
              onCheckedChange={(v) => update("pause_before_avatar", v)}
            />
          </div>
          <div className="md:col-span-2 space-y-3 rounded-md border p-3">
            <div className="space-y-1">
              <p className="text-sm font-medium">🗣️ Multi-Language Dubbing</p>
              <p className={HELP}>
                Generates dubbed videos for additional languages after English. Each selected language gets its own
                final_presentation_{"{lang}"}.mp4.
              </p>
            </div>
            <p className="text-xs font-medium">Target Languages (tick to select):</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {DUBBING_LANGUAGES.map((l) => (
                <label key={l.value} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={config.target_languages.includes(l.value)}
                    onCheckedChange={(v) => toggleLanguage(l.value, v === true)}
                  />
                  {l.label}
                </label>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 space-y-4 rounded-md border p-3">
            <div className="space-y-1">
              <p className="text-sm font-medium">🌐 Avatar Language & Speaker</p>
              <p className={HELP}>Full Content v5 is English only. Other languages are shown for reference and disabled.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SimpleSelect
                label="Language"
                value={config.avatar_language}
                options={AVATAR_LANGUAGE_OPTIONS as Option<"english">[]}
                onValueChange={() => undefined}
              />
              <SimpleSelect
                label="TTS Engine (English)"
                help="VoxCPM: voice cloning, as before. Sarvam: Bulbul v4 Flash / v3."
                value={config.tts_engine === "" ? "__voxcpm" : config.tts_engine}
                options={[
                  { value: "__voxcpm", label: "VoxCPM (default) — voice cloning, as before" },
                  { value: "sarvam", label: "Sarvam — Bulbul v4 Flash / v3" },
                ]}
                onValueChange={(v) => update("tts_engine", v === "__voxcpm" ? "" : (v as "sarvam"))}
              />
              {isSarvam && (
                <SimpleSelect
                  label="Sarvam model"
                  value={config.sarvam_model}
                  options={SARVAM_MODEL_OPTIONS}
                  onValueChange={(v) => update("sarvam_model", v)}
                />
              )}
              {isSarvam && (
                <div className="space-y-1.5 md:col-span-2">
                  <Label>Voice name</Label>
                  <Select
                    value={config.avatar_speaker}
                    onValueChange={(v) => update("avatar_speaker", v)}
                    onOpenChange={(o) => {
                      if (!o) setVoiceFilter("");
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a voice" />
                    </SelectTrigger>
                    <SelectContent>
                      <div className="p-1" onKeyDown={(e) => e.stopPropagation()}>
                        <Input
                          value={voiceFilter}
                          onChange={(e) => setVoiceFilter(e.target.value)}
                          placeholder="Filter voices"
                          className="h-8"
                          autoFocus
                        />
                      </div>
                      {filteredVoices.map((v) => (
                        <SelectItem key={v.value} value={v.value}>
                          {v.label}
                        </SelectItem>
                      ))}
                      {filteredVoices.length === 0 && (
                        <div className="px-2 py-1.5 text-xs text-muted-foreground">No voices match.</div>
                      )}
                    </SelectContent>
                  </Select>
                  <p className={HELP}>Sarvam voice used for narration. Type to filter the list.</p>
                </div>
              )}
              <SimpleSelect
                label="HeyGem Avatar Library"
                help="Optional. Uses a library avatar's stored face and voice."
                value={config.avatar_id === "" ? DEFAULT_SENTINEL : config.avatar_id}
                options={avatarOptions}
                onValueChange={(v) => update("avatar_id", v === DEFAULT_SENTINEL ? "" : v)}
              />
              <SimpleSelect
                label="Presenter engine"
                help="Lip-sync engine for the presenter."
                value={engineValue}
                options={engineOptions}
                onValueChange={(v) => update("avatar_engine", v === "__default" ? "" : v)}
              />
            </div>
          </div>
        </Block>

        {/* LLM Provider per Component */}
        <Block
          title="LLM Provider per Component"
          description="Default: Local Ollama. Manim and HyperFrames always use OpenRouter."
          icon={<Cpu className="h-4 w-4" />}
        >
          <div className="flex flex-wrap items-center gap-2 md:col-span-2">
            <span className={HELP}>Set all:</span>
            {SET_ALL_BUTTONS.map((b) => (
              <Button key={b.value} type="button" variant="outline" size="sm" onClick={() => setAllRouting(b.value)}>
                {b.label}
              </Button>
            ))}
          </div>
          {LLM_COMPONENTS.map((c) => (
            <SimpleSelect
              key={c.key}
              label={c.label}
              value={config.llm_routing[c.key]}
              options={LLM_OPTIONS}
              onValueChange={(v) => updateRouting(c.key, v)}
            />
          ))}
          <div className="space-y-1.5">
            <Label>Remotion Renderer</Label>
            <div className="rounded-md border p-2 text-xs text-muted-foreground">⛔ V3 N/A</div>
          </div>
          <div className="space-y-1.5">
            <Label>Video Renderer</Label>
            <div className="rounded-md border p-2 text-xs text-muted-foreground">⛔ V3 N/A</div>
          </div>
        </Block>

        <p className={HELP}>
          <Info className="mr-1 inline h-3.5 w-3.5" />
          Save as Default and the Job Repair / Beat Studio tools are not part of this card.
        </p>
      </CardContent>
    </Card>
  );
}
