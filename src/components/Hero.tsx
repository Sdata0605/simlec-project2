import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import type { HeroVideoSettings } from "@/hooks/useHomepageData";
import { LazyHeroLecturePlayer as HeroLecturePlayer } from "@/components/LazyHeroLecturePlayer";
import { HeroV4Launcher } from "@/components/HeroV4Launcher";
import { HOMEPAGE_HERO_LECTURE } from "@/lib/homepageHeroLecture";
import { openAskAI } from "@/lib/askAIStore";

// Only import first hero image statically - others loaded after first paint
import heroBoardExams from "@/assets/hero-board-exams.webp";

// Hero slide data - images loaded dynamically except first
const heroSlideData = [
  {
    title: "Prepare for your SSLC board exams",
    subtitle: "Class 10 lessons, practice and an AI Teacher in one place",
    points: [
      "Maths, Science, Social Science and more",
      "Ask the AI Teacher doubts in Kannada, Hindi or English",
      "Practice questions and mock tests in the board pattern",
    ],
    cta: "Browse courses",
  },
  {
    title: "Class 10, one chapter at a time",
    subtitle: "Watch the lesson, ask a doubt, then practise",
    points: [
      "Chapter-wise video lessons and notes",
      "Practice papers in the board pattern",
      "See which topics need more work",
    ],
    cta: "See all programs",
  },
  {
    title: "Ask, practise, improve",
    subtitle: "Maths, Science, Social Science and more",
    points: [
      "Step-by-step solutions to practice problems",
      "The AI Teacher explains from the basics",
      "Previous years' papers to practise with",
    ],
    cta: "Find your course",
  },
];

interface HeroProps {
  heroVideoSettings?: HeroVideoSettings;
}

export const Hero = (_props: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [heroBoardExams, heroBoardExams, heroBoardExams];
  const navigate = useNavigate();
  // Everyone opens the AI Teacher overlay. It shows the enrollment or key step as needed.
  const onAITeacherClick = () => openAskAI();

  // Auto-rotate slides - pause when tab is hidden (memory leak fix)
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) {
        setCurrentSlide((prev) => (prev + 1) % heroSlideData.length);
      }
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = heroSlideData.map((slide, index) => ({
    ...slide,
    image: heroImages[index],
  }));


  return (
    <section className="relative overflow-clip bg-gradient-hero border-b border-border py-12 md:py-16 lg:py-20">
      {/* Background Images */}
      {heroSlides.map((slide, index) => {
        const isActive = currentSlide === index;
        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Only render active slide image to reduce DOM/paint cost */}
            {isActive && (
              <img
                src={slide.image}
                alt={slide.title}
                width={1920}
                height={1080}
                className="w-full h-full object-cover opacity-[0.06] mix-blend-multiply"
                {...({ fetchpriority: index === 0 ? 'high' : 'low' } as any)}
                loading={index === 0 ? "eager" : "lazy"}
              />
            )}
          </div>
        );
      })}

      {/* One soft shape */}
      <div className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

      {/* Main Content */}
      <div className="container mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-10 lg:gap-14 items-center">
          {/* Left - Text Content */}
          <div className="w-full text-center lg:text-left">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  currentSlide === index
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 absolute -translate-x-8 pointer-events-none"
                }`}
              >
                <div className="space-y-4 animate-fade-in">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 shadow-soft">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">AI-powered learning</span>
                  </div>

                  {/* Title: only the active slide is an H1 so the page keeps exactly one */}
                  {currentSlide === index ? (
                    <h1 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground">
                      {slide.title}
                    </h1>
                  ) : (
                    <div className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground [font-family:var(--font-display)]">
                      {slide.title}
                    </div>
                  )}

                  {/* Subtitle */}
                  <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                    {slide.subtitle}
                  </p>

                  {/* Feature Points */}
                  <div className="space-y-2.5 pt-1 text-left max-w-xl mx-auto lg:mx-0">
                    {slide.points.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                        </div>
                        <p className="text-base text-foreground/85 leading-relaxed">{point}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start">
                    <Button
                      size="lg"
                      className="h-12 rounded-full px-6 text-base font-semibold shadow-soft gap-2"
                      onClick={onAITeacherClick}
                    >
                      <Sparkles className="w-5 h-5 shrink-0" />
                      <span>Open your AI Teacher</span>
                    </Button>
                    <Button
                      size="lg"
                      className="h-12 rounded-full border border-border bg-card px-6 text-base font-medium text-foreground hover:bg-secondary group"
                      asChild
                    >
                      <Link to="/programs">
                        <span className="flex items-center gap-2">
                          {slide.cta}
                          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 rounded-full border-transparent bg-transparent px-5 text-base text-accent hover:bg-accent/10"
                      onClick={() => navigate("/course/class-10-sslc-karnataka/preview")}
                    >
                      Try a free lesson
                    </Button>
                  </div>

                  <p className="pt-2 text-sm text-muted-foreground">
                    Includes model question papers for board practice.
                  </p>

                  {/* Feature chips */}
                  <div className="pt-1 flex flex-wrap gap-2 justify-center lg:justify-start">
                    <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Live classes</span>
                    <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Recorded lessons</span>
                    <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Mock tests</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Slide Indicators */}
            <div className="flex gap-2 pt-8 justify-center lg:justify-start">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    currentSlide === index
                      ? "bg-primary w-10"
                      : "bg-foreground/15 w-5 hover:bg-foreground/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right - Compact AI Lecture Player (mobile-style on desktop) */}
          <div className="w-full lg:w-[480px] justify-self-center lg:justify-self-end">
            {HOMEPAGE_HERO_LECTURE.player === "v4" ? (
              <HeroV4Launcher
                jobId={HOMEPAGE_HERO_LECTURE.jobId}
                vimeoId={HOMEPAGE_HERO_LECTURE.vimeoId}
                videoMp4Url={HOMEPAGE_HERO_LECTURE.videoMp4Url}
                title={HOMEPAGE_HERO_LECTURE.title}
                subtitle={HOMEPAGE_HERO_LECTURE.subtitle}
                forceCompact
                mobileExtraHeight={30}
              />
            ) : (
              <HeroLecturePlayer
                jobId={HOMEPAGE_HERO_LECTURE.jobId}
                title={HOMEPAGE_HERO_LECTURE.title}
                subtitle={HOMEPAGE_HERO_LECTURE.subtitle}
                forceCompact
                mobileExtraHeight={30}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
