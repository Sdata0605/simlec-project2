import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEOHead } from '@/components/SEO';
import { ArrowLeft, ThumbsUp, CheckCircle, Bot, Flag, Clock, Eye, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useForumPost } from '@/hooks/useForumPosts';
import { useForumReplies, useCreateForumReply, useToggleUpvote, useAcceptAnswer } from '@/hooks/useForumReplies';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import FlagContentDialog from '@/components/forum/FlagContentDialog';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const ForumPost = () => {
  const { id } = useParams<{ id: string }>();
  const { data: post, isLoading: postLoading } = useForumPost(id || '');
  const { data: replies, isLoading: repliesLoading } = useForumReplies(id || '');
  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
  });
  const createReply = useCreateForumReply();
  const toggleUpvote = useToggleUpvote();
  const acceptAnswer = useAcceptAnswer();

  const [replyContent, setReplyContent] = useState('');
  const [flagDialogOpen, setFlagDialogOpen] = useState(false);
  const [flagTarget, setFlagTarget] = useState<{ type: 'post' | 'reply'; id: string } | null>(null);

  const handleSubmitReply = async () => {
    if (!replyContent.trim() || !id) return;
    await createReply.mutateAsync({ postId: id, content: replyContent });
    setReplyContent('');
  };

  const handleFlag = (type: 'post' | 'reply', targetId: string) => {
    setFlagTarget({ type, id: targetId });
    setFlagDialogOpen(true);
  };

  const isAuthor = user?.id === post?.author_id;

  if (postLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6 md:py-10 max-w-3xl">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded-full w-1/4" />
            <div className="h-6 bg-muted rounded-full w-3/4" />
            <div className="h-32 bg-muted rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background flex flex-col">
      <Header />
      <SEOHead
        title={post?.title || 'Forum Post'}
        description={post?.content ? post.content.substring(0, 155) + '...' : 'View this discussion on Lumora forum.'}
        keywords="forum post, student discussion, Lumora"
      />
      <div className="container mx-auto px-4 py-6 md:py-10 max-w-3xl space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
          <Link to="/" className="inline-flex items-center hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Home
          </Link>
          <span>/</span>
          <Link
            to={post?.category?.slug ? `/forum/category/${post.category.slug}` : '/forum'}
            className="inline-flex items-center hover:text-foreground"
          >
            {post?.category?.name || 'Forum'}
          </Link>
        </div>

        {/* Question card */}
        <Card className="rounded-2xl border border-border bg-card shadow-soft border-t-4 border-t-primary">
          <CardHeader>
            <div className="flex items-start gap-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {post?.author?.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <CardTitle className="text-2xl md:text-3xl font-semibold leading-tight [font-family:var(--font-display)]">
                    {post?.title}
                  </CardTitle>
                  {post?.is_answered && (
                    <Badge className="rounded-full bg-success/15 text-success">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Answered
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{post?.author?.full_name || 'Anonymous'}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post?.created_at && formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {post?.view_count} views
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none dark:prose-invert text-foreground mb-4">
              <p className="whitespace-pre-wrap">{post?.content}</p>
            </div>
            {user && !isAuthor && (
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full text-muted-foreground hover:text-destructive"
                onClick={() => handleFlag('post', post?.id || '')}
              >
                <Flag className="w-4 h-4 mr-1" />
                Report
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Answers Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-semibold">
              {replies?.length || 0} {replies?.length === 1 ? 'answer' : 'answers'}
            </h2>
          </div>

          {repliesLoading ? (
            <div className="space-y-4">
              {[1, 2].map(i => (
                <Card key={i} className="animate-pulse rounded-2xl border border-border bg-card shadow-soft">
                  <CardContent className="pt-6">
                    <div className="h-16 bg-muted rounded-xl" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : replies?.length === 0 ? (
            <Card className="rounded-2xl border border-dashed border-border bg-card py-8 text-center">
              <CardContent>
                <MessageSquare className="w-10 h-10 mx-auto text-accent mb-3" />
                <p className="text-muted-foreground">No answers yet. Know it? Help a classmate out.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {replies?.map(reply => (
                <Card
                  key={reply.id}
                  className={`rounded-2xl shadow-soft ${
                    reply.is_accepted_answer ? 'border-success/50 bg-success/5' : 'border-border bg-card'
                  } ${reply.is_ai_generated ? 'border-l-4 border-l-accent' : ''}`}
                >
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      {/* Upvote Section */}
                      <div className="flex flex-col items-center gap-1 rounded-xl bg-muted/60 px-1.5 py-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`rounded-full ${reply.user_upvoted ? 'text-primary bg-primary/10' : ''}`}
                          onClick={() => toggleUpvote.mutate({
                            replyId: reply.id,
                            isUpvoted: reply.user_upvoted || false
                          })}
                          disabled={!user || toggleUpvote.isPending}
                        >
                          <ThumbsUp className="w-4 h-4" />
                        </Button>
                        <span className="text-sm font-semibold">{reply.upvotes}</span>
                      </div>

                      {/* Reply Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-secondary text-accent">
                              {reply.is_ai_generated ? (
                                <Bot className="w-4 h-4" />
                              ) : (
                                reply.author?.full_name?.charAt(0) || 'U'
                              )}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-foreground">
                            {reply.is_ai_generated ? 'Lumora AI' : reply.author?.full_name || 'Anonymous'}
                          </span>
                          {reply.is_ai_generated && (
                            <Badge className="rounded-full bg-accent text-accent-foreground text-xs">
                              <Bot className="w-3 h-3 mr-1" />
                              AI answer
                            </Badge>
                          )}
                          {reply.is_accepted_answer && (
                            <Badge className="rounded-full bg-success/15 text-success">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Best answer
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground sm:ml-auto">
                            {formatDistanceToNow(new Date(reply.created_at), { addSuffix: true })}
                          </span>
                        </div>
                        <div className="prose prose-sm max-w-none dark:prose-invert text-foreground">
                          <p className="whitespace-pre-wrap">{reply.content}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          {isAuthor && !reply.is_accepted_answer && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full border-success/40 text-success hover:bg-success/10"
                              onClick={() => acceptAnswer.mutate({ replyId: reply.id, postId: id || '' })}
                              disabled={acceptAnswer.isPending}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Mark as best answer
                            </Button>
                          )}
                          {user && user.id !== reply.author_id && !reply.is_ai_generated && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full text-muted-foreground hover:text-destructive"
                              onClick={() => handleFlag('reply', reply.id)}
                            >
                              <Flag className="w-4 h-4 mr-1" />
                              Report
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <Separator className="bg-border" />

          {/* Reply Form */}
          {user ? (
            <Card className="rounded-2xl border border-border bg-card shadow-soft">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-3">Your answer</h3>
                <Textarea
                  placeholder="Explain it the way you'd want it explained..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  rows={4}
                  className="rounded-xl bg-background mb-4"
                />
                <Button
                  className="rounded-full"
                  onClick={handleSubmitReply}
                  disabled={!replyContent.trim() || createReply.isPending}
                >
                  {createReply.isPending ? 'Posting...' : 'Post answer'}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-2xl bg-secondary border-0 py-6 text-center">
              <CardContent>
                <p className="text-muted-foreground">
                  <Link to="/auth" className="text-primary font-medium hover:underline">Sign in</Link> to answer this question
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Footer />

      <FlagContentDialog
        open={flagDialogOpen}
        onOpenChange={setFlagDialogOpen}
        target={flagTarget}
      />
      <BottomNav />
    </div>
  );
};

export default ForumPost;
