import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

const HEADING = "mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-background/60 [font-family:var(--font-body)]";
const LINK = "text-sm text-background/75 hover:text-background transition-colors";
const POPULAR_PILL = "rounded-full border border-background/20 px-3 py-1 text-xs text-background/70 hover:border-background/50 hover:text-background transition-colors";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center">
              <span aria-hidden className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="text-3xl font-semibold tracking-tight [font-family:var(--font-display)]">Lumora</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/70">
              Calm, focused learning. Clear lessons, steady practice, and progress you can see.
            </p>
            <a
              href="mailto:contact@example.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-background/80 hover:text-background"
            >
              <Mail className="w-4 h-4 text-primary" />
              contact@example.com
            </a>
          </div>

          {/* Learn */}
          <div>
            <h3 className={HEADING}>Learn</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/programs/cbse" className={LINK}>CBSE</Link>
              </li>
              <li>
                <Link to="/programs/puc" className={LINK}>PUC</Link>
              </li>
              <li>
                <Link to="/programs/board-exams-sslc" className={LINK}>SSLC</Link>
              </li>
              <li>
                <Link to="/programs/pharmacy-courses" className={LINK}>Pharmacy</Link>
              </li>
              <li>
                <Link to="/programs" className={LINK}>All courses</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className={HEADING}>Company</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/about" className={LINK}>About</Link>
              </li>
              <li>
                <Link to="/how-it-works" className={LINK}>How it works</Link>
              </li>
              <li>
                <Link to="/success-stories" className={LINK}>Learner stories</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={HEADING}>Support</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/support" className={LINK}>Help center</Link>
              </li>
              <li>
                <Link to="/contact" className={LINK}>Contact</Link>
              </li>
              <li>
                <Link to="/terms" className={LINK}>Terms</Link>
              </li>
              <li>
                <Link to="/privacy" className={LINK}>Privacy</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular topics – SEO internal linking */}
        <nav aria-label="Popular searches" className="mt-12 border-t border-background/15 pt-8">
          <h3 className={HEADING}>Popular topics</h3>
          <div className="flex flex-wrap gap-2">
            <Link to="/programs/cbse" className={POPULAR_PILL}>CBSE online coaching</Link>
            <Link to="/programs/cbse/cbsc-10th" className={POPULAR_PILL}>CBSE Class 10 online classes</Link>
            <Link to="/programs/cbse/cbsc-11th" className={POPULAR_PILL}>CBSE Class 11 online classes</Link>
            <Link to="/programs/cbse/cbsc-12th" className={POPULAR_PILL}>CBSE Class 12 online classes</Link>
            <Link to="/programs/puc" className={POPULAR_PILL}>PUC online classes</Link>
            <Link to="/programs/board-exams-sslc" className={POPULAR_PILL}>SSLC board exam coaching</Link>
            <Link to="/programs/board-exams-sslc/karnataka-sslc" className={POPULAR_PILL}>Karnataka SSLC online classes</Link>
            <Link to="/programs/pharmacy-courses" className={POPULAR_PILL}>Pharmacy courses online</Link>
            <Link to="/programs/pharmacy-courses/bpharm" className={POPULAR_PILL}>B.Pharm online classes</Link>
            <Link to="/programs/pharmacy-courses/dpharm-1st-year" className={POPULAR_PILL}>D.Pharm 1st year online</Link>
            <Link to="/programs" className={POPULAR_PILL}>Browse all online courses</Link>
            <Link to="/success-stories" className={POPULAR_PILL}>Learner stories</Link>
            <Link to="/how-it-works" className={POPULAR_PILL}>How Lumora works</Link>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/15">
        <div className="container mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-background/60">
          <span>© {new Date().getFullYear()} Lumora. All rights reserved.</span>
          <span>Made for curious learners.</span>
        </div>
      </div>
    </footer>
  );
};
