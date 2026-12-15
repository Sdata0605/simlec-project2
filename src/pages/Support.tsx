// Support page - v2
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { SEOHead } from "@/components/SEO/SEOHead";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/structuredData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/mobile/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  HelpCircle, 
  MessageSquare, 
  ArrowLeft, 
  BookOpen,
  FileText,
  Ticket,
  CreditCard,
  Settings,
  GraduationCap,
  Shield,
  Wrench,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  ThumbsDown,
  Loader2
} from "lucide-react";
import { SupportFAQSearch } from "@/components/support/SupportFAQSearch";
import { SupportCategoryTabs } from "@/components/support/SupportCategoryTabs";
import { SupportFAQs } from "@/components/support/SupportFAQs";
import { SupportChat } from "@/components/support/SupportChat";
import { SupportTicketForm } from "@/components/support/SupportTicketForm";
import { SupportTicketList } from "@/components/support/SupportTicketList";
import { useSupportFAQs, useSearchFAQs } from "@/hooks/useSupportFAQs";
import { useSupportAssistant } from "@/hooks/useSupportAssistant";
import { useSupportArticles, useUserArticleFeedback, useSubmitArticleFeedback, SupportArticle } from "@/hooks/useSupportArticles";
import { supabase } from "@/integrations/supabase/client";
import { LucideIcon } from "lucide-react";

// Icon mapping for database articles
const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  GraduationCap,
  Settings,
  CreditCard,
  Shield,
  Wrench,
  HelpCircle,
  FileText,
};
const getArticleIcon = (iconName: string): LucideIcon => {
  return ICON_MAP[iconName] || BookOpen;
};

const Support = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showChat, setShowChat] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mainTab, setMainTab] = useState("faqs");
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const chatPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showChat && chatPanelRef.current) {
      const top = chatPanelRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, [showChat]);

  const { data: faqs, isLoading: faqsLoading } = useSupportFAQs(selectedCategory);
  const { data: searchResults, isLoading: searchLoading } = useSearchFAQs(searchTerm);
  
  // Articles hooks
  const { data: articles, isLoading: articlesLoading } = useSupportArticles();
  const { data: userFeedback } = useUserArticleFeedback(userId);
  const submitFeedback = useSubmitArticleFeedback();

  const {
    messages,
    isLoading: chatLoading,
    currentTicketId,
    createTicket,
    sendMessage,
    resolveTicket,
    escalateTicket,
    clearMessages,
    setMessages,
    setCurrentTicketId
  } = useSupportAssistant();

  // Check auth status
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsAuthenticated(!!user);
      setUserId(user?.id);
    });
  }, []);
  
  // Get user's feedback for a specific article
  const getUserFeedbackForArticle = (articleId: string) => {
    return userFeedback?.find(f => f.article_id === articleId);
  };

  // Handle feedback submission
  const handleFeedback = (articleId: string, isHelpful: boolean) => {
    if (!userId) {
      navigate('/auth?tab=login');
      return;
    }
    
    const existingFeedback = getUserFeedbackForArticle(articleId);
    submitFeedback.mutate({
      articleId,
      userId,
      isHelpful,
      existingFeedback,
    });
  };

  // Load existing ticket messages
  const loadTicketMessages = async (ticketId: string) => {
    const { data: ticketMessages } = await supabase
      .from('support_messages')
      .select('*')
      .eq('ticket_id', ticketId)
      .order('created_at', { ascending: true });

    if (ticketMessages) {
      setMessages(ticketMessages.map((m) => ({
        id: m.id,
        role: m.sender_type === 'user' ? 'user' as const : 'assistant' as const,
        content: m.content,
        createdAt: new Date(m.created_at)
      })));
      setCurrentTicketId(ticketId);
      // Stay on whichever tab triggered the load; don't force-switch tabs
      setShowChat(true);
    }
  };

  const handleStartChat = async (category: string, subject: string, message: string) => {
    if (!isAuthenticated) {
      navigate('/auth?tab=login');
      return;
    }

    const ticket = await createTicket(category, subject, message);
    if (ticket) {
      setShowChat(true);
      // Send the initial message to AI
      await sendMessage(message, ticket.id);
    }
  };

  const handleResolve = async () => {
    if (currentTicketId) {
      const success = await resolveTicket(currentTicketId);
      if (success) {
        setShowChat(false);
        clearMessages();
      }
    }
  };

  const handleEscalate = async () => {
    if (currentTicketId) {
      const success = await escalateTicket(currentTicketId);
      if (success) {
        setShowChat(false);
        clearMessages();
      }
    }
  };

  const handleBackToFAQs = () => {
    setShowChat(false);
    clearMessages();
  };

  const displayFaqs = searchTerm.length >= 2 ? searchResults : faqs;
  const isLoadingFaqs = searchTerm.length >= 2 ? searchLoading : faqsLoading;
  
  // Show only 4 FAQs initially, all when searching or expanded
  const visibleFaqs = searchTerm.length >= 2 ? displayFaqs : (showAllFaqs ? displayFaqs : displayFaqs?.slice(0, 4));
  const hasMoreFaqs = (displayFaqs?.length || 0) > 4;

  // Reset showAllFaqs when category changes
  useEffect(() => {
    setShowAllFaqs(false);
  }, [selectedCategory]);

  // Check if AI has responded (show feedback buttons)
  const showFeedback = messages.length > 0 && messages[messages.length - 1]?.role === 'assistant';

  return (
    <>
      <SEOHead
        title="Help Center & FAQs"
        description="Get help with your Lumora account, payments, courses, and more. Browse FAQs or chat with our AI support assistant."
        keywords="Lumora help, support, FAQ, customer service, AI assistant"
        canonicalUrl="https://lumora.example/support"
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [
            generateBreadcrumbSchema([
              { name: "Home", url: "https://lumora.example" },
              { name: "Help Center", url: "https://lumora.example/support" },
            ]),
            generateFAQSchema([
              { question: "How do I reset my password?", answer: "Go to the login page and click 'Forgot Password'. Enter your registered email and follow the reset link sent to your inbox." },
              { question: "How do I access my purchased course?", answer: "Log in to your Lumora account, go to 'My Courses' in the dashboard, and click on the course to start learning." },
              { question: "What payment methods are accepted?", answer: "We accept UPI, credit/debit cards, net banking, and popular wallets through Razorpay and PhonePe." },
              { question: "How does the AI tutor work?", answer: "Our AI tutor provides personalized explanations, clears doubts instantly in English, Hindi, and Kannada, and generates practice questions tailored to your learning gaps." },
            ]),
          ]
        }}
      />
      
      <Header />
      
      <main className="min-h-screen bg-background text-foreground pb-20 md:pb-0">
        {/* Hero Section */}
        <section className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-none">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-14">
            {/* Back Button */}
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)}
              className="mb-4 gap-2 -ml-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-card"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <div className="text-center max-w-3xl mx-auto mb-6">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <HelpCircle className="h-4 w-4" />
                Help centre
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                How can we help?
              </h1>
              <p className="mt-3 text-base text-muted-foreground">
                Search the answers below, read a guide, or chat with our assistant.
              </p>
            </div>

            <SupportFAQSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
        </section>

        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-6 md:py-10">
          <Tabs value={mainTab} onValueChange={setMainTab} className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-6 md:mb-8 h-auto rounded-full bg-secondary p-1">
              <TabsTrigger value="articles" className="gap-1 sm:gap-2 rounded-full py-2 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Guides</span>
              </TabsTrigger>
              <TabsTrigger value="faqs" className="gap-1 sm:gap-2 rounded-full py-2 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft">
                <HelpCircle className="h-4 w-4" />
                <span className="hidden sm:inline">FAQs</span>
              </TabsTrigger>
              <TabsTrigger value="tickets" className="gap-1 sm:gap-2 rounded-full py-2 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft">
                <Ticket className="h-4 w-4" />
                <span className="hidden sm:inline">My tickets</span>
              </TabsTrigger>
            </TabsList>

            {/* Articles Tab */}
            <TabsContent value="articles">
              {articlesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {articles?.map((article) => {
                    const isExpanded = expandedArticle === article.id;
                    const IconComponent = getArticleIcon(article.icon_name);
                    const feedback = getUserFeedbackForArticle(article.id);
                    
                    return (
                      <Collapsible
                        key={article.id}
                        open={isExpanded}
                        onOpenChange={(open) => setExpandedArticle(open ? article.id : null)}
                        className={isExpanded ? "md:col-span-2 lg:col-span-3" : ""}
                      >
                        <Card className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover">
                          <CollapsibleTrigger asChild>
                            <div className="cursor-pointer">
                              <CardHeader>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                      <IconComponent className="h-5 w-5" />
                                    </div>
                                    <CardTitle className="text-base sm:text-lg font-semibold text-foreground">{article.title}</CardTitle>
                                  </div>
                                  {isExpanded ? (
                                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                                  ) : (
                                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                  )}
                                </div>
                              </CardHeader>
                              <CardContent>
                                <CardDescription className="mb-4">
                                  {article.description}
                                </CardDescription>
                                {!isExpanded && (
                                  <div className="flex items-center text-primary text-sm font-medium">
                                    Read guide <ArrowRight className="h-4 w-4 ml-1" />
                                  </div>
                                )}
                              </CardContent>
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                              <Separator className="mb-4 bg-border" />
                              <div className="prose prose-sm dark:prose-invert max-w-none space-y-2">
                                {article.content.split('\n').map((line, index) => {
                                  // Helper to render inline bold text
                                  const renderWithBold = (text: string) => {
                                    const parts = text.split(/(\*\*[^*]+\*\*)/g);
                                    return parts.map((part, i) => {
                                      if (part.startsWith('**') && part.endsWith('**')) {
                                        return <strong key={i} className="text-foreground font-semibold">{part.slice(2, -2)}</strong>;
                                      }
                                      return part;
                                    });
                                  };

                                  // Main header (##)
                                  if (line.startsWith('## ')) {
                                    return (
                                      <h2 key={index} className="text-xl font-semibold mt-6 mb-3 text-foreground border-b border-border pb-2">
                                        {line.replace('## ', '')}
                                      </h2>
                                    );
                                  }
                                  // Subheader (###)
                                  if (line.startsWith('### ')) {
                                    return (
                                      <h3 key={index} className="text-base font-semibold mt-5 mb-2 text-foreground">
                                        {line.replace('### ', '')}
                                      </h3>
                                    );
                                  }
                                  // Numbered list items
                                  if (line.match(/^\d+\.\s/)) {
                                    const content = line.replace(/^\d+\.\s/, '');
                                    const number = line.match(/^(\d+)\./)?.[1];
                                    return (
                                      <div key={index} className="flex gap-3 ml-2">
                                        <span className="text-primary font-medium shrink-0">{number}.</span>
                                        <span className="text-muted-foreground">{renderWithBold(content)}</span>
                                      </div>
                                    );
                                  }
                                  // Bullet points (handles both - and • formats)
                                  if (line.startsWith('- ') || line.startsWith('• ')) {
                                    const content = line.replace(/^[-•]\s/, '');
                                    return (
                                      <div key={index} className="flex gap-3 ml-2">
                                        <span className="text-primary">•</span>
                                        <span className="text-muted-foreground">{renderWithBold(content)}</span>
                                      </div>
                                    );
                                  }
                                  // Empty lines
                                  if (line.trim() === '') {
                                    return <div key={index} className="h-1" />;
                                  }
                                  // Regular paragraph with bold support
                                  return (
                                    <p key={index} className="text-base text-muted-foreground leading-relaxed">
                                      {renderWithBold(line)}
                                    </p>
                                  );
                                })}
                              </div>
                              
                              {/* Feedback Section */}
                              <div className="mt-4 rounded-2xl border border-border bg-muted/50 p-4">
                              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                                <p className="text-sm text-muted-foreground">Did this guide help?</p>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant={feedback?.is_helpful === true ? "default" : "outline"}
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleFeedback(article.id, true);
                                    }}
                                    disabled={submitFeedback.isPending}
                                    className="gap-1 rounded-full"
                                  >
                                    <ThumbsUp className="h-4 w-4" />
                                    Yes {article.helpful_count > 0 && `(${article.helpful_count})`}
                                  </Button>
                                  <Button
                                    variant={feedback?.is_helpful === false ? "destructive" : "outline"}
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleFeedback(article.id, false);
                                    }}
                                    disabled={submitFeedback.isPending}
                                    className="gap-1 rounded-full"
                                  >
                                    <ThumbsDown className="h-4 w-4" />
                                    No {article.not_helpful_count > 0 && `(${article.not_helpful_count})`}
                                  </Button>
                                </div>
                              </div>
                              </div>
                              
                              <Button 
                                variant="ghost" 
                                onClick={() => setExpandedArticle(null)}
                                className="mt-4 gap-2 rounded-full"
                              >
                                Close guide
                                <ChevronUp className="h-4 w-4" />
                              </Button>
                            </div>
                          </CollapsibleContent>
                        </Card>
                      </Collapsible>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* FAQs Tab */}
            <TabsContent value="faqs">
              {showChat ? (
                <div className="space-y-4" ref={chatPanelRef}>
                  <Button 
                    variant="ghost" 
                    onClick={handleBackToFAQs}
                    className="gap-2 rounded-full text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to questions
                  </Button>
                  
                  <SupportChat
                    messages={messages}
                    isLoading={chatLoading}
                    onSendMessage={(msg) => sendMessage(msg)}
                    ticketId={currentTicketId}
                    onResolve={handleResolve}
                    onEscalate={handleEscalate}
                    showFeedback={showFeedback}
                  />
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Category Tabs */}
                  {!searchTerm && (
                    <div className="flex justify-center">
                      <SupportCategoryTabs 
                        selectedCategory={selectedCategory} 
                        onCategoryChange={setSelectedCategory} 
                      />
                    </div>
                  )}

                  {/* FAQs Section */}
                  <section>
                    <div className="flex items-center gap-2 mb-6">
                      <BookOpen className="h-5 w-5 text-accent" />
                      <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                        {searchTerm ? `Results for "${searchTerm}"` : "Common questions"}
                      </h2>
                    </div>
                    <SupportFAQs 
                      faqs={visibleFaqs} 
                      isLoading={isLoadingFaqs}
                      searchTerm={searchTerm}
                    />
                    
                    {/* See More / Show Less Button */}
                    {!searchTerm && hasMoreFaqs && (
                      <div className="text-center mt-6">
                        {!showAllFaqs ? (
                          <Button 
                            variant="outline" 
                            onClick={() => setShowAllFaqs(true)}
                            className="gap-2 rounded-full border-border"
                          >
                            Show {(displayFaqs?.length || 0) - 4} more
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button 
                            variant="ghost" 
                            onClick={() => setShowAllFaqs(false)}
                            className="gap-2 rounded-full"
                          >
                            Show fewer
                            <ChevronUp className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    )}
                  </section>

                  <Separator className="my-8" />

                  {/* Chat Section */}
                  <section>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground mb-4">
                        <MessageSquare className="h-4 w-4" />
                        <span>Still stuck?</span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">Chat with our assistant</h2>
                      <p className="text-sm text-muted-foreground">
                        It can help with your account, payments, technical problems and course access. If it can't, it passes you to our team.
                      </p>
                    </div>

                    {isAuthenticated ? (
                      <SupportTicketForm onSubmit={handleStartChat} isLoading={chatLoading} />
                    ) : (
                      <Card className="rounded-2xl border border-border bg-card shadow-soft max-w-md mx-auto">
                        <CardContent className="p-10 text-center">
                          <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <MessageSquare className="h-6 w-6" />
                          </div>
                          <h3 className="text-base font-semibold text-foreground mb-2">Log in to chat</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Log in so we can see your account and help faster.
                          </p>
                          <Button className="rounded-full" onClick={() => navigate('/auth?tab=login')}>
                            Log in
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </section>
                </div>
              )}
            </TabsContent>

            {/* My Support Tickets Tab */}
            <TabsContent value="tickets">
              {isAuthenticated ? (
                showChat ? (
                  <div className="space-y-4" ref={chatPanelRef}>
                    <Button
                      variant="ghost"
                      onClick={handleBackToFAQs}
                      className="gap-2 rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back to my tickets
                    </Button>
                    <SupportChat
                      messages={messages}
                      isLoading={chatLoading}
                      onSendMessage={(msg) => sendMessage(msg)}
                      ticketId={currentTicketId}
                      onResolve={handleResolve}
                      onEscalate={handleEscalate}
                      showFeedback={showFeedback}
                    />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <SupportTicketForm onSubmit={handleStartChat} isLoading={chatLoading} />
                    <SupportTicketList onSelectTicket={loadTicketMessages} />
                  </div>
                )
              ) : (
                <Card className="rounded-2xl border border-border bg-card shadow-soft max-w-md mx-auto">
                  <CardContent className="p-10 text-center">
                    <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Ticket className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">Log in to see your tickets</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your conversations with support appear here once you log in.
                    </p>
                    <Button className="rounded-full" onClick={() => navigate('/auth?tab=login')}>
                      Log in
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
      <BottomNav />
    </>
  );
};

export default Support;
