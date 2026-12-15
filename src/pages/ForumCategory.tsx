import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEOHead } from '@/components/SEO';
import { ArrowLeft, Plus, MessageSquare, Eye, Clock, CheckCircle, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useForumPosts } from '@/hooks/useForumPosts';
import { useForumCategories } from '@/hooks/useForumCategories';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import CreatePostDialog from '@/components/forum/CreatePostDialog';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const ForumCategory = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: posts, isLoading } = useForumPosts(slug);
  const { data: categories } = useForumCategories();
  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
  });
  const [createPostOpen, setCreatePostOpen] = useState(false);

  const category = categories?.find(c => c.slug === slug);

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-background flex flex-col">
      <Header />
      <SEOHead
        title={category?.name ? `${category.name} Forum` : 'Forum Category'}
        description={category?.description || `Browse and ask questions in the ${category?.name || ''} category on Lumora forum.`}
        keywords={`${category?.name || ''}, forum, student questions, discussions`}
        canonicalUrl={`https://lumora.example/forum/category/${slug}`}
      />
      <div className="container mx-auto px-4 py-6 md:py-10 max-w-5xl space-y-6">
        {/* Header */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
            <Link to="/" className="inline-flex items-center hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/forum" className="inline-flex items-center hover:text-foreground">
              Forum
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground">{category?.name || 'Forum topic'}</h1>
              <p className="text-muted-foreground mt-2">{category?.description}</p>
            </div>
            <Button onClick={() => setCreatePostOpen(true)} disabled={!user} className="rounded-full self-start sm:self-auto">
              <Plus className="w-4 h-4 mr-2" />
              Ask a question
            </Button>
          </div>
          {category?.is_general && (
            <span className="mt-4 inline-flex items-center rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-medium">
              <Bot className="w-3 h-3 mr-1" />
              No reply in 10 minutes? AI will answer.
            </span>
          )}
        </div>

        {/* Posts List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                <div className="h-5 bg-muted rounded-full w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded-full w-1/2" />
              </div>
            ))}
          </div>
        ) : posts?.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card py-12 px-6 text-center">
            <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">No questions here yet</h3>
            <p className="text-muted-foreground mb-4">
              Be the first to ask. Someone here may know the answer.
            </p>
            <Button onClick={() => setCreatePostOpen(true)} disabled={!user} className="rounded-full">
              Ask a question
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {posts?.map(post => (
              <div
                key={post.id}
                className="rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition cursor-pointer p-5 md:p-6"
                onClick={() => navigate(`/forum/post/${post.id}`)}
              >
                <div className="flex items-start gap-4">
                  <Avatar className="h-8 w-8 md:h-10 md:w-10">
                    <AvatarFallback className="bg-secondary text-accent font-semibold">
                      {post.author?.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-semibold leading-snug text-foreground">{post.title}</h3>
                      {post.is_pinned && (
                        <span className="inline-flex items-center rounded-full bg-secondary text-secondary-foreground px-2.5 py-0.5 text-xs font-medium">
                          Pinned
                        </span>
                      )}
                      {post.is_answered && (
                        <span className="inline-flex items-center rounded-full bg-success/15 text-success px-2.5 py-0.5 text-xs font-medium">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Answered
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {post.content}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{post.author?.full_name || 'Anonymous'}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {post.reply_count} replies
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.view_count} views
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />

      <CreatePostDialog
        open={createPostOpen}
        onOpenChange={setCreatePostOpen}
        categories={categories || []}
        defaultCategoryId={category?.id}
      />
      <BottomNav />
    </div>
  );
};

export default ForumCategory;
