import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SUPABASE_URL } from '@/lib/supabaseUrl';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { SmartHeader } from '@/components/SmartHeader';
import { Footer } from '@/components/Footer';
import { SEOHead } from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { 
  CheckCircle2, 
  Tag, 
  Sparkles,
  ArrowLeft,
  Shield
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useAuth } from '@/contexts/AuthContext';
import { EnrollAuthStep } from '@/components/enroll/EnrollAuthStep';
import { EnrollStepIndicator } from '@/components/enroll/EnrollStepIndicator';
import { BottomNav } from '@/components/mobile/BottomNav';
import { useIsMobile } from '@/hooks/use-mobile';
import { getCoursePriceBreakdown } from '@/lib/gst';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Enroll = () => {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const navigate = useNavigate();
  const { data: userData, isLoading: userLoading } = useCurrentUser();
  const { isAuthenticated, isLoading: authLoading, user: authUser } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [discount, setDiscount] = useState<any>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [currentStep, setCurrentStep] = useState<'auth' | 'payment'>(isAuthenticated ? 'payment' : 'auth');
  const isMobile = useIsMobile();
  const paymentHandled = useRef(false);
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    city: '',
  });

  // Sync step with auth state
  useEffect(() => {
    if (isAuthenticated) setCurrentStep('payment');
  }, [isAuthenticated]);

  // Pre-fill form data from user profile, auth metadata, or auth step
  useEffect(() => {
    const meta = authUser?.user_metadata as Record<string, any> | undefined;
    const profileName = userData?.profile?.full_name;
    const metaName = meta?.full_name;
    const profilePhone = userData?.profile?.phone_number;
    const metaPhone = meta?.phone;
    const profileEmail = userData?.email;
    const authEmail = authUser?.email;

    setFormData(prev => ({
      fullName: profileName || metaName || prev.fullName || '',
      email: profileEmail || authEmail || prev.email || '',
      phone: profilePhone || metaPhone || prev.phone || '',
      state: prev.state,
      city: prev.city,
    }));
  }, [userData, authUser]);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Fetch course details
  const { data: course, isLoading } = useQuery({
    queryKey: ['course-enroll', courseSlug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select(`
          *,
          course_subjects (
            popular_subjects (
              name
            )
          )
        `)
        .eq('slug', courseSlug)
        .eq('is_active', true)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!courseSlug,
  });


  // Featured course-specific promo (active + within validity window)
  const { data: featuredPromo } = useQuery({
    queryKey: ['featured-course-promo', course?.id],
    queryFn: async () => {
      if (!course?.id) return null;
      const nowIso = new Date().toISOString();
      const { data } = await supabase
        .from('discount_codes')
        .select('code, description, discount_percent, discount_amount, valid_until')
        .eq('course_id', course.id)
        .eq('is_active', true)
        .gt('valid_until', nowIso)
        .order('discount_percent', { ascending: false, nullsFirst: false })
        .limit(1)
        .maybeSingle();
      return data;
    },
    enabled: !!course?.id,
  });

  // Check if user is already enrolled
  useEffect(() => {
    const checkEnrollment = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || !course) return;

      const { data: enrollment } = await supabase
        .from('enrollments')
        .select('id')
        .eq('student_id', user.id)
        .eq('course_id', course.id)
        .eq('is_active', true)
        .single();

      if (enrollment) {
        toast.info('You are already enrolled in this course');
        navigate('/dashboard');
      }
    };

    checkEnrollment();
  }, [course, navigate]);

  const handleApplyPromo = async (codeOverride?: string) => {
    const code = (codeOverride ?? promoCode).trim();
    if (!code || !course) return;

    setIsApplyingPromo(true);
    try {
      const { data, error } = await supabase.functions.invoke('validate-promo-code', {
        body: { code: code.toUpperCase(), course_id: course.id }
      });

      if (error) throw error;

      if (data.valid) {
        setDiscount(data);
        toast.success('Promo code applied successfully!');
      } else {
        toast.error(data.message || 'Invalid promo code');
        setDiscount(null);
      }
    } catch (error: any) {
      console.error('Error applying promo:', error);
      toast.error('Failed to apply promo code');
      setDiscount(null);
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    if (!course) return;

    if (!formData.fullName || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please login to continue');
        navigate('/auth');
        return;
      }

      // course.price_inr is GST-inclusive; breakdown.total is the amount to charge (after promo)
      const { total } = getCoursePriceBreakdown(course.price_inr || 0, discount);

      // Free course short-circuit: create enrollment via edge function, skip Razorpay
      if (total <= 0) {
        const { data: freeData, error: freeErr } = await supabase.functions.invoke('enroll-free-course', {
          body: { courseId: course.id },
        });
        if (freeErr || !freeData?.enrolled) {
          throw new Error(freeErr?.message || freeData?.error || 'Failed to enroll');
        }
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        toast.success('Enrolled — enjoy the course!');
        navigate(`/learning/${course.slug}`);
        return;
      }


      // Create payment order
      const { data: orderData, error: orderError } = await supabase.functions.invoke('create-payment-order', {
        body: {
          amount: total,
          courses: [{ id: course.id, name: course.name, price: total }],
          customerInfo: formData,
          promoCode: discount ? promoCode.toUpperCase() : null,
          userId: user.id
        }
      });

      if (orderError) throw orderError;

      // Open Razorpay checkout
      // Charge the server-computed amount so the Razorpay order and checkout match
      const payAmount = typeof orderData?.amount === 'number' ? orderData.amount : total;

      if (orderData.razorpayOrderId && orderData.razorpayKeyId && window.Razorpay) {
        const options = {
          key: orderData.razorpayKeyId,
          amount: payAmount * 100,
          currency: 'INR',
          name: 'Lumora',
          description: `Payment for ${course.name}`,
          order_id: orderData.razorpayOrderId,
          prefill: {
            name: formData.fullName,
            email: formData.email,
            contact: formData.phone
          },
          theme: { color: '#6366f1' },
          // Bank/card pages return the result to our server endpoint, which verifies the
          // payment, enrolls the student and redirects back to the app's result page.
          callback_url: `${SUPABASE_URL}/functions/v1/razorpay-callback?return=${encodeURIComponent(window.location.origin)}`,
          handler: async (response: any) => {
            paymentHandled.current = true;
            try {
              console.log('[Enroll] Razorpay handler fired, verifying payment...', response.razorpay_payment_id);
              // The server takes the course, user and amount from the order itself;
              // only the Razorpay response fields and our order id are sent.
              const { data: verifyData, error: verifyError } = await supabase.functions.invoke('verify-payment', {
                body: {
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  orderId: orderData.orderId,
                }
              });

              if (verifyError || !verifyData?.verified) {
                // Never show success unless the server confirmed the payment.
                console.error('[Enroll] Payment not verified:', verifyError, verifyData);
                // The failed page re-checks the order row and shows "confirming" if it is still pending.
                setIsProcessing(false);
                navigate(`/payment-failed?orderId=${encodeURIComponent(orderData.orderId)}`, {
                  state: { orderId: orderData.orderId, courseSlug: course.slug },
                });
                return;
              }

              toast.success('Enrollment successful!');
              // The success page shows the receipt only after reading the 'success' row itself.
              navigate(`/payment-success?orderId=${encodeURIComponent(orderData.orderId)}`, {
                state: { orderId: orderData.orderId },
              });
            } catch (err) {
              console.error('[Enroll] Verification error:', err);
              setIsProcessing(false);
              navigate(`/payment-failed?orderId=${encodeURIComponent(orderData.orderId)}`, {
                state: { orderId: orderData.orderId, courseSlug: course.slug },
              });
            }
          },
          modal: {
            ondismiss: () => {
              if (!paymentHandled.current) {
                setIsProcessing(false);
                toast.info('Payment cancelled');
              }
            }
          }
        };

        paymentHandled.current = false;
        const razorpay = new window.Razorpay(options);
        razorpay.on('payment.failed', (response: any) => {
          paymentHandled.current = true;
          const reason = response?.error?.description || 'Payment failed';
          setIsProcessing(false);
          try { razorpay.close(); } catch { /* modal may already be closed */ }
          navigate(`/payment-failed?orderId=${encodeURIComponent(orderData.orderId)}`, {
            state: { orderId: orderData.orderId, courseSlug: course.slug, reason },
          });
        });
        razorpay.open();
      } else {
        // Demo mode fallback
        console.log('Demo mode - Razorpay not available');
        toast.error('Payment gateway not configured. Please contact support.');
        setIsProcessing(false);
      }
    } catch (error: any) {
      console.error('Enrollment error:', error);
      toast.error(error.message || 'Failed to process enrollment');
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SmartHeader minimal />
        <main className="flex-1 container mx-auto max-w-6xl px-4 md:px-6 py-6 md:py-10">
          <Skeleton className="h-96 mb-8 rounded-2xl" />
        </main>
        {!isMobile && <Footer />}
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SmartHeader minimal />
        <main className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md space-y-4">
            <h1 className="text-xl md:text-2xl font-semibold text-foreground">We couldn&apos;t find that course</h1>
            <Button asChild className="rounded-full">
              <Link to="/programs">Browse programs</Link>
            </Button>
          </div>
        </main>
        {!isMobile && <Footer />}
      </div>
    );
  }

  // Enrollment and payment are not open for coming-soon courses.
  if (course.is_coming_soon) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SmartHeader minimal />
        <main className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center space-y-4 max-w-md">
            <h1 className="text-xl md:text-2xl font-semibold text-foreground">{course.name}</h1>
            <p className="text-sm text-muted-foreground">Enrolment for this course hasn&apos;t opened yet.</p>
            <Button asChild className="rounded-full">
              <Link to="/programs">Browse programs</Link>
            </Button>
          </div>
        </main>
        {!isMobile && <Footer />}
      </div>
    );
  }

  const subjects = course.course_subjects?.map((cs: any) => cs.popular_subjects?.name).filter(Boolean) || [];
  const breakdown = getCoursePriceBreakdown(course.price_inr || 0, discount);
  const { original: originalPrice, discount: discountAmount, base, gst, total } = breakdown;

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-background text-foreground">
      <SEOHead
        title={`Enroll in ${course.name} | Lumora`}
        description={`Enroll in ${course.name} and start learning today`}
      />
      <SmartHeader minimal />

      <main className="flex-1 bg-background">
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-6 md:py-10">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-4 md:mb-6 -ml-2 rounded-full text-muted-foreground hover:text-foreground">
            <Link to={`/programs/${courseSlug}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to course
            </Link>
          </Button>

          {/* Step Indicator */}
          <EnrollStepIndicator currentStep={currentStep} />

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Left Column: Auth or Payment Form */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              {currentStep === 'auth' ? (
                <EnrollAuthStep
                  onAuthenticated={(authData) => {
                    setFormData(prev => ({
                      ...prev,
                      fullName: authData.fullName || prev.fullName,
                      email: authData.email || prev.email,
                      phone: authData.phone || prev.phone,
                    }));
                    // Force refetch profile data for pre-fill
                    queryClient.invalidateQueries({ queryKey: ['current-user'] });
                    setCurrentStep('payment');
                  }}
                />
              ) : userLoading ? (
                <Card className="rounded-2xl border border-border bg-card shadow-soft">
                  <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                    <Skeleton className="h-8 w-64 mb-2" />
                    <Skeleton className="h-4 w-48" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="rounded-2xl border border-border bg-card shadow-soft">
                  <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                    <CardTitle className="text-xl md:text-2xl font-semibold text-foreground">Your details</CardTitle>
                    <p className="text-sm text-muted-foreground">We&apos;ll use these for your receipt and account.</p>
                  </CardHeader>
                  <CardContent className="p-5 md:p-6 pt-0">
                    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName" className="text-sm font-medium">Full name *</Label>
                          <Input
                            id="fullName"
                            className="h-11 rounded-xl border-border bg-background"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Your full name"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              className="h-11 rounded-xl border-border bg-background"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="you@example.com"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone" className="text-sm font-medium">Mobile number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              className="h-11 rounded-xl border-border bg-background"
                              required
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              placeholder="10-digit mobile number"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="state" className="text-sm font-medium">State</Label>
                            <Input
                              id="state"
                              className="h-11 rounded-xl border-border bg-background"
                              value={formData.state}
                              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                              placeholder="State"
                            />
                          </div>
                          <div>
                            <Label htmlFor="city" className="text-sm font-medium">City</Label>
                            <Input
                              id="city"
                              className="h-11 rounded-xl border-border bg-background"
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              placeholder="City"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 rounded-xl bg-muted/50 p-3">
                        <Checkbox
                          id="terms"
                          checked={agreedToTerms}
                          onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                        />
                        <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                          I agree to the terms and conditions and the privacy policy
                        </Label>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full h-12 text-base rounded-full"
                        disabled={isProcessing || !agreedToTerms || !course}
                      >
                        {isProcessing ? 'Processing...' : (total <= 0 ? 'Enrol for free' : `Pay ₹${total.toLocaleString()}`)}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Summary */}
            <div className="space-y-4 md:space-y-5 order-1 lg:order-2">
              {/* Course Summary */}
              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardHeader className="p-5 md:p-6 pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Your course</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 space-y-4">
                  {course.thumbnail_url && (
                    <img
                      src={course.thumbnail_url}
                      alt={course.name}
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{course.name}</h3>
                    {subjects.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {subjects.map((subject: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="rounded-full">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Promo Code */}
              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardHeader className="p-5 md:p-6 pb-2">
                  <CardTitle className="text-base font-semibold flex items-center gap-2 text-foreground">
                    <Tag className="h-4 w-4 text-accent" />
                    Promo code
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 space-y-3">
                  {featuredPromo && !discount && (
                    <button
                      type="button"
                      onClick={() => {
                        setPromoCode(featuredPromo.code);
                        handleApplyPromo(featuredPromo.code);
                      }}
                      className="group relative w-full overflow-hidden rounded-xl border-2 border-dashed border-primary/50 bg-primary/5 p-3 text-left transition hover:border-primary hover:bg-primary/10"
                    >
                      <div className="hidden" />
                      <div className="relative flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <Sparkles className="h-5 w-5 text-primary shrink-0" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono font-bold text-primary">
                                {featuredPromo.code}
                              </span>
                              <Badge className="rounded-full bg-primary text-primary-foreground border-0">
                                {featuredPromo.discount_percent
                                  ? `${featuredPromo.discount_percent}% OFF`
                                  : `₹${featuredPromo.discount_amount} OFF`}
                              </Badge>
                            </div>
                            {featuredPromo.description && (
                              <p className="text-xs text-muted-foreground truncate">
                                {featuredPromo.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-primary whitespace-nowrap">
                          Apply
                        </span>
                      </div>
                    </button>
                  )}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      className="h-10 rounded-xl uppercase"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      disabled={!!discount}
                    />
                    {discount ? (
                      <Button
                        variant="outline"
                        className="rounded-full border-border"
                        onClick={() => {
                          setDiscount(null);
                          setPromoCode('');
                        }}
                      >
                        Remove
                      </Button>
                    ) : (
                      <Button
                        className="rounded-full"
                        onClick={() => handleApplyPromo()}
                        disabled={isApplyingPromo || !promoCode.trim()}
                      >
                        {isApplyingPromo ? 'Checking...' : 'Apply'}
                      </Button>
                    )}
                  </div>
                  {discount && (
                    <div className="rounded-xl border p-3 bg-success/10 border-success/30">
                      <p className="text-sm font-medium text-success">
                        ✓ {discount.description}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Price Breakdown */}
              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardHeader className="p-5 md:p-6 pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Price details</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Course price (incl. GST)</span>
                    <span className="text-foreground">₹{originalPrice.toLocaleString()}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-success">
                      <span>Discount</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price before GST</span>
                    <span className="text-foreground">₹{base.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span className="text-foreground">₹{gst.toLocaleString()}</span>
                  </div>

                  <div className="border-t border-border pt-3 flex justify-between font-semibold text-lg">
                    <span className="text-foreground">Total</span>
                    <span className="[font-family:var(--font-display)] text-primary">₹{total.toLocaleString()}</span>
                  </div>

                  <p className="text-xs text-muted-foreground text-right">
                    ₹{base.toLocaleString()} + ₹{gst.toLocaleString()} GST (18%) = ₹{total.toLocaleString()}
                  </p>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card className="rounded-2xl border border-border bg-muted/50">
                <CardHeader className="p-5 md:p-6 pb-2">
                  <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    What you get
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    <span>Full course access</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-accent" />
                    <span>Secure payment through Razorpay</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {!isMobile && <Footer />}
      <BottomNav />
    </div>
  );
};

export default Enroll;
