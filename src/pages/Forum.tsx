import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SEOHead } from '@/components/SEO';
import { MessageSquare, Users, Plus, BookOpen, HelpCircle, ArrowRight, Lock, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useForumCategories } from '@/hooks/useForumCategories';
import { useForumGroups, useJoinGroup, useLeaveGroup } from '@/hooks/useForumGroups';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';
import CreatePostDialog from '@/components/forum/CreatePostDialog';
import CreateGroupDialog from '@/components/forum/CreateGroupDialog';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const Forum = () => {
  const navigate = useNavigate();
  const { data: categories, isLoading: categoriesLoading } = useForumCategories();
  const { data: groups, isLoading: groupsLoading } = useForumGroups();
  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
  });
  const joinGroup = useJoinGroup();
  const leaveGroup = useLeaveGroup();

  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);

  const generalCategory = categories?.find(c => c.is_general);
  const subjectCategories = categories?.filter(c => !c.is_general) || [];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0 flex flex-col">
      <Header />
      <SEOHead
        title="Community Forum"
        description="Join the Lumora student community forum. Ask questions, share knowledge, get AI-assisted answers, and connect with peers across subjects."
        keywords="student forum, discussion board, ask questions, peer learning, Lumora community"
        canonicalUrl="https://lumora.example/forum"
      />
      <div className="container mx-auto px-4 py-6 md:py-10 space-y-8">
        {/* Hero */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-3">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to home
            </Link>
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              Community
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold mt-3">Student forum</h1>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Ask a question, help a classmate, and study together.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="rounded-full" onClick={() => setCreatePostOpen(true)} disabled={!user}>
                <Plus className="w-4 h-4 mr-2" />
                Ask a question
              </Button>
              <Button variant="outline" className="rounded-full border-border" onClick={() => setCreateGroupOpen(true)} disabled={!user}>
                <Users className="w-4 h-4 mr-2" />
                Start a group
              </Button>
            </div>
            {!user && (
              <p className="text-sm text-muted-foreground">
                <Link to="/auth" className="text-primary font-medium hover:underline">Sign in</Link> to ask or answer
              </p>
            )}
          </div>
        </div>

        {/* How it works */}
        <Card className="rounded-2xl border border-accent/20 bg-secondary">
          <CardContent className="p-5 md:p-6">
            <div className="flex items-start gap-3 md:gap-4">
              <div className="h-10 w-10 rounded-xl bg-accent text-accent-foreground grid place-items-center flex-shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">How it works</h3>
                <ul className="grid gap-2 sm:grid-cols-2 text-sm text-foreground/80 mt-3">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Post in the right place: a subject, or General for everything else.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>In General, if no one replies within 10 minutes, AI steps in with an answer.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Upvote answers that help, and mark the one that solved it.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Join a group to keep talking with classmates.</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="categories" className="space-y-6">
          <TabsList className="h-auto rounded-full border border-border bg-muted/70 p-1">
            <TabsTrigger value="categories" className="rounded-full px-5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Topics</TabsTrigger>
            <TabsTrigger value="groups" className="rounded-full px-5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="space-y-6">
            {/* General */}
            {generalCategory && (
              <div className="mb-6">
                <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  General
                </h2>
                <Link to={`/forum/category/${generalCategory.slug}`} className="block group">
                <Card
                  className="cursor-pointer rounded-2xl border border-border border-l-4 border-l-primary bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition"
                >
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <CardTitle className="text-xl font-semibold">{generalCategory.name}</CardTitle>
                        <CardDescription>{generalCategory.description}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                        <Badge variant="secondary" className="rounded-full">
                          {generalCategory.post_count || 0} posts
                        </Badge>
                        <Badge className="rounded-full bg-accent text-accent-foreground">
                          AI helps here
                        </Badge>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors hidden sm:block" />
                      </div>
                    </div>
                  </CardHeader>
                </Card>
                </Link>
              </div>
            )}

            {/* Subject Categories */}
            <div>
              <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-accent" />
                By subject
              </h2>
              {categoriesLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <Card key={i} className="rounded-2xl border border-border bg-card shadow-soft animate-pulse">
                      <CardHeader>
                        <div className="h-5 bg-muted rounded-full w-3/4 mb-2" />
                        <div className="h-4 bg-muted rounded-full w-1/2" />
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subjectCategories.map(category => (
                    <Link key={category.id} to={`/forum/category/${category.slug}`} className="block group h-full">
                    <Card
                      className="h-full cursor-pointer rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between gap-3">
                          <CardTitle className="text-lg font-semibold">{category.name}</CardTitle>
                          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </div>
                        <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                          <span>{category.description}</span>
                          <Badge variant="secondary" className="ml-2 rounded-full bg-secondary text-secondary-foreground">
                            {category.post_count || 0}
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <Users className="w-5 h-5 text-accent" />
                Study groups
              </h2>
            </div>

            {groupsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <Card key={i} className="rounded-2xl border border-border bg-card shadow-soft animate-pulse">
                    <CardHeader>
                      <div className="h-5 bg-muted rounded-full w-3/4 mb-2" />
                      <div className="h-4 bg-muted rounded-full w-1/2" />
                    </CardHeader>
                  </Card>
                ))}
              </div>
            ) : groups?.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card py-12 px-6 text-center">
                <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2">No groups yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start one for your class or subject and invite friends.
                </p>
                <Button className="rounded-full" onClick={() => setCreateGroupOpen(true)} disabled={!user}>
                  Start a group
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groups?.map(group => (
                  <Card
                    key={group.id}
                    className={`h-full cursor-pointer rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-hover ${
                      group.is_member ? 'hover:border-primary/50' : 'opacity-95'
                    }`}
                    onClick={() => {
                      if (group.is_member) {
                        navigate(`/forum/group/${group.id}`);
                      }
                    }}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        {/* Group Avatar */}
                        <div className="flex-shrink-0">
                          <div className="h-12 w-12 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
                            {group.avatar_url ? (
                              <img
                                src={group.avatar_url}
                                alt={group.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="text-lg font-semibold text-accent">
                                {group.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-semibold flex items-center gap-2 truncate">
                              {group.name}
                              {group.is_private && (
                                <Lock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              )}
                            </CardTitle>
                            {group.subject && (
                              <Badge variant="secondary" className="flex-shrink-0 ml-2 rounded-full bg-secondary text-secondary-foreground">{group.subject.name}</Badge>
                            )}
                          </div>
                          <CardDescription className="line-clamp-1">
                            {group.description || 'No description yet'}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {group.member_count} member{group.member_count !== 1 ? 's' : ''}
                        </span>
                        {user && (
                          group.is_member ? (
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs rounded-full border-success/40 text-success">Joined</Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="rounded-full text-muted-foreground"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  leaveGroup.mutate(group.id);
                                }}
                                disabled={leaveGroup.isPending}
                              >
                                Leave
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              className="rounded-full"
                              onClick={(e) => {
                                e.stopPropagation();
                                joinGroup.mutate(group.id);
                              }}
                              disabled={joinGroup.isPending || (group.is_private)}
                            >
                              {group.is_private ? 'Private' : 'Join'}
                            </Button>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <Footer />

      <CreatePostDialog
        open={createPostOpen}
        onOpenChange={setCreatePostOpen}
        categories={categories || []}
      />
      <BottomNav />
      <CreateGroupDialog
        open={createGroupOpen}
        onOpenChange={setCreateGroupOpen}
      />
    </div>
  );
};

export default Forum;
