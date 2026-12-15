import { signOutEverywhere } from "@/lib/signOut";
import { Button } from "@/components/ui/button";
import { Menu, Search, ChevronDown, Bell, User, LogOut, LayoutDashboard, X, Sparkles, GraduationCap } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MegaMenu } from "@/components/MegaMenu";
import { useSearchCourses } from "@/hooks/usePaginatedCourses";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/contexts/AuthContext";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { openAskAI } from "@/lib/askAIStore";

const WORDMARK = "text-2xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]";
const PILL = "rounded-full px-4 h-9 inline-flex items-center text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export const Header = ({ minimal = false }: { minimal?: boolean } = {}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Use centralized auth context instead of duplicate listeners
  const { user } = useAuth();
  const { data: currentUserData } = useCurrentUser();
  const userProfile = currentUserData?.profile;

  const debouncedSearch = useDebounce(searchQuery, 300);
  const { data: searchResults, isLoading: searchLoading } = useSearchCourses(debouncedSearch, 8);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOutEverywhere();
    navigate('/');
  };

  const getUserInitials = () => {
    if (userProfile?.full_name) {
      return userProfile.full_name
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return user?.email?.[0]?.toUpperCase() || 'U';
  };

  const handleSearchSelect = (slug: string) => {
    setSearchQuery("");
    setIsSearchOpen(false);
    navigate(`/programs/${slug}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/programs?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 lg:h-[72px] items-center justify-between gap-4">
            {/* Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                sessionStorage.setItem('slStayHome', '1');
                navigate('/');
              }}
              className="flex items-center shrink-0"
            >
              <span aria-hidden className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-primary" />
              <span className={WORDMARK}>Lumora</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-3 flex-1 max-w-4xl">
              {!minimal && (
                <div className="flex items-center gap-1 rounded-full border border-border bg-card/70 p-1">
                  <MegaMenu />
                </div>
              )}
              {!minimal && (
              <div ref={searchRef} className="relative flex-1 max-w-sm">{/* Search Bar with Dropdown */}
                <form onSubmit={handleSearchSubmit}>
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search courses"
                    className="h-10 rounded-full border-border bg-card pl-10 pr-9 text-sm placeholder:text-muted-foreground focus-visible:ring-primary/40"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchOpen(true);
                    }}
                    onFocus={() => setIsSearchOpen(true)}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setSearchQuery("");
                        setIsSearchOpen(false);
                      }}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </form>

                {/* Search Results Dropdown */}
                {isSearchOpen && searchQuery.length >= 2 && (
                  <div className="absolute top-full left-0 right-0 mt-2 max-h-96 overflow-y-auto z-50 rounded-2xl border border-border bg-card shadow-soft p-1">
                    {searchLoading ? (
                      <div className="p-4 text-center text-muted-foreground">
                        Searching...
                      </div>
                    ) : searchResults && searchResults.length > 0 ? (
                      <>
                        {searchResults.map((course) => (
                          <button
                            key={course.id}
                            onClick={() => handleSearchSelect(course.slug)}
                            className="w-full px-3 py-2.5 flex items-center gap-3 rounded-xl hover:bg-muted transition-colors text-left"
                          >
                            {course.thumbnail_url ? (
                              <img
                                src={course.thumbnail_url}
                                alt={course.name}
                                className="w-11 h-11 rounded-lg object-cover"
                              />
                            ) : (
                              <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center">
                                <Search className="w-5 h-5 text-accent" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{course.name}</p>
                              {course.short_description && (
                                <p className="text-xs text-muted-foreground truncate">
                                  {course.short_description}
                                </p>
                              )}
                              {course.price_inr !== null && (
                                <p className="text-xs font-semibold text-primary">
                                  {course.price_inr === 0 ? "Free" : `₹${course.price_inr.toLocaleString()}`}
                                </p>
                              )}
                            </div>
                          </button>
                        ))}
                        <button
                          onClick={handleSearchSubmit}
                          className="mt-1 w-full rounded-xl px-3 py-2.5 text-center text-sm font-medium text-primary hover:bg-primary/10 border-t border-border"
                        >
                          View all results for "{searchQuery}"
                        </button>
                      </>
                    ) : (
                      <div className="p-4 text-center text-muted-foreground">
                        No courses found for "{searchQuery}"
                      </div>
                    )}
                  </div>
                )}
              </div>
              )}
            </div>

            {/* Desktop Right Menu */}
            <nav className="hidden lg:flex items-center gap-2">
              {user ? (
                <>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="gap-2 rounded-full pl-1 pr-3 h-10">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-accent-foreground text-xs font-semibold">
                            {getUserInitials()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="hidden md:inline-block max-w-[140px] truncate text-sm">
                          {userProfile?.full_name || user.email}
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-60 rounded-2xl border-border bg-card p-1.5 shadow-soft">
                      <div className="px-2 py-1.5">
                        <p className="text-sm font-medium">{userProfile?.full_name || 'User'}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link to="/profile" className="cursor-pointer rounded-lg">
                          <User className="mr-2 h-4 w-4" />
                          My Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard" className="cursor-pointer rounded-lg">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/my-courses" className="cursor-pointer rounded-lg">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          My Courses
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/recordings" className="cursor-pointer rounded-lg">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          My Recordings
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => openAskAI()} className="cursor-pointer rounded-lg">
                        <GraduationCap className="mr-2 h-4 w-4" />
                        AI Teacher
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer rounded-lg text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Link to="/how-it-works" className={PILL}>How it works</Link>
                  <Link to="/contact" className={PILL}>Contact</Link>
                  <Link to="/auth?tab=login">
                    <Button variant="ghost" className="rounded-full px-4">Log in</Button>
                  </Link>
                  <Link to="/auth?tab=signup">
                    <Button className="rounded-full px-5 shadow-soft">Start learning</Button>
                  </Link>
                </>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-full"
              aria-label="Open menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu: full-screen sheet (rendered outside the header, whose backdrop-blur would trap fixed positioning) */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] flex flex-col bg-background">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <span className={WORDMARK}>Lumora</span>
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Close menu" onClick={() => setIsMenuOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-2">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search courses"
                className="h-12 rounded-full bg-card pl-10 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 mb-2">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{userProfile?.full_name || 'User'}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <Link to="/profile" className="block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Profile
                </Link>
                <Link to="/dashboard" className="block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Dashboard
                </Link>
                <Link to="/my-courses" className="block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  My Courses
                </Link>
                <button
                  type="button"
                  className="block w-full text-left rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false);
                    openAskAI();
                  }}
                >
                  AI Teacher
                </button>
                <Button variant="outline" className="mt-4 w-full rounded-full h-12 text-destructive border-destructive/40" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link to="/how-it-works" className="block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  How it works
                </Link>
                <Link to="/contact" className="block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
                <div className="mt-auto pt-6 grid grid-cols-2 gap-3">
                  <Link to="/auth?tab=login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full rounded-full h-12">
                      Log in
                    </Button>
                  </Link>
                  <Link to="/auth?tab=signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full rounded-full h-12 shadow-soft">Start learning</Button>
                  </Link>
                </div>
              </>
            )}
          </nav>
        </div>
      )}
    </>
  );
};
