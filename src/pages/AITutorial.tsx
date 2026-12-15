import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, PlayCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SEOHead } from '@/components/SEO';
import { SmartHeader } from '@/components/SmartHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';

const AITutorial = () => {
  const [currentTime, setCurrentTime] = useState('00:00');

  return (
    <>
      <SEOHead title="AI Tutorial | Lumora" description="AI-powered video learning" />
      <SmartHeader />
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        {/* Back Button */}
        <div className="border-b border-border bg-card/60">
          <div className="container mx-auto px-4 py-3">
            <Link to="/learning">
              <Button variant="ghost" className="rounded-full text-muted-foreground hover:text-foreground hover:bg-muted">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to my lessons
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6 md:py-10">
          <div className="max-w-5xl mx-auto space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">Chapter 1: Units and Measurements • Physics</p>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground">Physical Quantities</h1>
            </div>

            {/* Video Player */}
            <Card className="overflow-hidden rounded-2xl border-border shadow-soft">
              <div className="aspect-video bg-foreground flex items-center justify-center">
                <PlayCircle className="h-24 w-24 text-background opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
              </div>
              <div className="p-3 md:p-4 bg-card border-t border-border">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <span className="font-mono text-xs md:text-sm text-muted-foreground">{currentTime} / 30:00</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs rounded-full">Speed: 1x</Button>
                    <Button size="sm" variant="outline" className="text-xs rounded-full">Quality: 720p</Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tabs: Transcript & Q&A */}
            <Tabs defaultValue="transcript" className="w-full">
              <TabsList className="h-auto rounded-full bg-muted/70 p-1 border border-border">
                <TabsTrigger value="transcript" className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Transcript</TabsTrigger>
                <TabsTrigger value="qa" className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Ask AI</TabsTrigger>
                <TabsTrigger value="related" className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Related topics</TabsTrigger>
              </TabsList>

              <TabsContent value="transcript" className="space-y-4">
                <Card className="rounded-2xl border-border bg-card p-4 md:p-6 shadow-soft max-h-[400px] overflow-y-auto">
                  <div className="space-y-2">
                    <div className="rounded-xl p-3 hover:bg-secondary cursor-pointer">
                      <span className="font-mono text-sm text-accent mr-3">00:00</span>
                      <span className="text-sm">
                        In this lesson, we'll explore the fundamental concept of physical quantities...
                      </span>
                    </div>
                    <div className="rounded-xl p-3 hover:bg-secondary cursor-pointer">
                      <span className="font-mono text-sm text-accent mr-3">00:45</span>
                      <span className="text-sm">
                        Physical quantities are properties that can be measured...
                      </span>
                    </div>
                    <div className="rounded-xl p-3 hover:bg-secondary cursor-pointer">
                      <span className="font-mono text-sm text-accent mr-3">01:30</span>
                      <span className="text-sm">
                        We can classify physical quantities into two main categories...
                      </span>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="qa" className="space-y-4">
                <Card className="rounded-2xl border-border bg-card p-6 shadow-soft">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-secondary text-accent grid place-items-center shrink-0">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Ask about this lesson</h3>
                      <p className="text-sm text-muted-foreground">
                        Stuck on an idea from the video? Ask and get a quick answer.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl bg-muted p-4 text-sm">
                      <p className="text-sm">Try: "What are scalar and vector quantities?"</p>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type your question"
                        className="flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <Button className="rounded-full">Ask</Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="related" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="rounded-2xl border-border bg-card p-5 shadow-soft hover:shadow-hover transition-shadow cursor-pointer">
                    <h4 className="font-semibold mb-2">SI Units</h4>
                    <p className="text-sm text-muted-foreground">Learn about the International System of Units</p>
                  </Card>
                  <Card className="rounded-2xl border-border bg-card p-5 shadow-soft hover:shadow-hover transition-shadow cursor-pointer">
                    <h4 className="font-semibold mb-2">Dimensional Analysis</h4>
                    <p className="text-sm text-muted-foreground">Understanding dimensions in physics</p>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="flex-1 sm:flex-none rounded-full">Mark as done</Button>
              <Button size="lg" variant="outline" className="flex-1 sm:flex-none rounded-full border-border">Next topic</Button>
              <Button size="lg" variant="outline" className="flex-1 sm:flex-none rounded-full border-border">Practise questions</Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <BottomNav />
    </>
  );
};

export default AITutorial;
