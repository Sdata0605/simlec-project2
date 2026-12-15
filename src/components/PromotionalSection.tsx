import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, ArrowRight, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

export const PromotionalSection = () => {
  return (
    <section className="py-14 md:py-20 bg-background">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-accent text-accent-foreground px-6 py-10 md:px-12 md:py-14 shadow-soft text-center space-y-8 max-w-4xl mx-auto">
          {/* Soft shape */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />

          {/* Badge */}
          <Badge className="relative rounded-full bg-accent-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground border-0 hover:bg-accent-foreground/10">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Get started
          </Badge>

          {/* Heading */}
          <h2 className="relative text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-accent-foreground">
            Start with one course
            <span className="block mt-1 text-accent-foreground/80">and learn at your own pace</span>
          </h2>

          <p className="relative text-base md:text-lg text-accent-foreground/80 max-w-2xl mx-auto">
            Each course brings lessons, practice tests and the AI Teacher together. The price and access period are shown on every course page before you pay.
          </p>

          {/* Features Grid */}
          <div className="relative grid md:grid-cols-3 gap-4 pt-2 text-left">
            <div className="rounded-2xl border border-accent-foreground/15 bg-accent-foreground/5 p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-foreground/10">
                <IndianRupee className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-base font-semibold text-accent-foreground mb-1">Clear pricing</h3>
              <p className="text-sm text-accent-foreground/75">
                See the price and what is included before you enrol.
              </p>
            </div>

            <div className="rounded-2xl border border-accent-foreground/15 bg-accent-foreground/5 p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-foreground/10">
                <Sparkles className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-base font-semibold text-accent-foreground mb-1">AI Teacher, any time</h3>
              <p className="text-sm text-accent-foreground/75">Ask doubts out loud in English, Hindi or Kannada.</p>
            </div>

            <div className="rounded-2xl border border-accent-foreground/15 bg-accent-foreground/5 p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-foreground/10">
                <TrendingUp className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-base font-semibold text-accent-foreground mb-1">Track your progress</h3>
              <p className="text-sm text-accent-foreground/75">Mock tests show which chapters need more work.</p>
            </div>
          </div>

          {/* CTA */}
          <div className="relative pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft hover:bg-primary/90 group"
            >
              <Link to="/programs">
                Browse courses
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <p className="relative text-sm text-accent-foreground/70">
            Free sample lessons are open to everyone.
          </p>
        </div>
      </div>
    </section>
  );
};
