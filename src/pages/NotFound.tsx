import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Helmet>
        <title>Page Not Found | Lumora</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <SmartHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="rounded-2xl border border-border bg-card shadow-soft max-w-lg w-full p-8 md:p-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Error 404</p>
          <h1 className="text-6xl md:text-7xl font-semibold tracking-tight text-primary">404</h1>
          <h2 className="mt-4 text-xl md:text-2xl font-semibold text-foreground">This page doesn't exist</h2>
          <p className="max-w-sm mx-auto mt-2 text-sm text-muted-foreground">
            The link may be broken, or the page may have moved.
          </p>
          <code className="mt-3 inline-block rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
            {location.pathname}
          </code>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="rounded-full">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Go to home
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-border">
              <Link to="/support">Get help</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
