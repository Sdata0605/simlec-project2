import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SUPABASE_URL } from '@/lib/supabaseUrl';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/SEO';
import { SmartHeader } from '@/components/SmartHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';
import { useCart } from '@/hooks/useCart';
import { formatINR } from '@/lib/utils';
import { splitInclusiveGST } from '@/lib/gst';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();

  const discount = location.state?.discount || 0;
  const promoCode = location.state?.promoCode || null;
  // GST-inclusive final amount; base and GST are derived from it for display.
  const finalAmount = total - discount;
  const { base: finalBase, gst: finalGst } = splitInclusiveGST(finalAmount);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    city: '',
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Load Razorpay script on-demand (only when user actually pays)
  const ensureRazorpay = (): Promise<boolean> =>
    new Promise((resolve) => {
      if (typeof window === 'undefined') return resolve(false);
      if ((window as any).Razorpay) return resolve(true);
      const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay]');
      if (existing) {
        existing.addEventListener('load', () => resolve(true), { once: true });
        existing.addEventListener('error', () => resolve(false), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.dataset.razorpay = 'true';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!acceptedTerms) {
      toast({
        title: 'Terms Required',
        description: 'Please accept terms and conditions',
        variant: 'destructive',
      });
      return;
    }

    setProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Create payment order with correct data structure
      const { data: orderData, error: orderError } = await supabase.functions.invoke(
        'create-payment-order',
        {
          body: {
            userId: user.id,
            amount: finalAmount,
            courses: items.map((item) => ({
              id: item.course_id,
              price: item.course_price,
              name: item.course_name
            })),
            customerInfo: formData,
            promoCode
          },
        }
      );

      if (orderError) throw orderError;

      console.log('Order created:', orderData);

      // If Razorpay order was created, open checkout
      if (orderData.razorpayOrderId && orderData.razorpayKeyId) {
        await ensureRazorpay();
      }
      if (orderData.razorpayOrderId && orderData.razorpayKeyId && window.Razorpay) {
        // Charge the server-computed amount so the Razorpay order and checkout match
        const payAmount = typeof orderData?.amount === 'number' ? orderData.amount : finalAmount;
        // Set once the handler or payment.failed takes over, so ondismiss doesn't double-report.
        let paymentHandled = false;
        const options = {
          key: orderData.razorpayKeyId,
          amount: payAmount * 100,
          currency: 'INR',
          name: 'Lumora',
          description: `Payment for ${items.length} course(s)`,
          order_id: orderData.razorpayOrderId,
          prefill: {
            name: formData.fullName,
            email: formData.email,
            contact: formData.phone
          },
          theme: {
            color: '#6366f1'
          },
          // Bank/card pages return the result to our server endpoint, which verifies the
          // payment, enrolls the student and redirects back to the app's result page.
          callback_url: `${SUPABASE_URL}/functions/v1/razorpay-callback?return=${encodeURIComponent(window.location.origin)}`,
          handler: async (response: any) => {
            console.log('Razorpay payment response:', response);
            paymentHandled = true;
            const failedUrl = `/payment-failed?orderId=${encodeURIComponent(orderData.orderId)}`;

            try {
              // Verify payment
              const { data: verifyData, error: verifyError } = await supabase.functions.invoke(
                'verify-payment',
                {
                  body: {
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    orderId: orderData.orderId,
                  }
                }
              );

              if (verifyError || !verifyData?.verified) {
                // The failed page re-checks the order row and shows "confirming" if still pending.
                setProcessing(false);
                navigate(failedUrl, { state: { orderId: orderData.orderId } });
                return;
              }

              await clearCart();
              // The success page shows the receipt only after reading the 'success' row itself.
              navigate(`/payment-success?orderId=${encodeURIComponent(orderData.orderId)}`, {
                state: { orderId: orderData.orderId },
              });
            } catch (err) {
              console.error('Payment verification error:', err);
              setProcessing(false);
              navigate(failedUrl, { state: { orderId: orderData.orderId } });
            }
          },
          modal: {
            ondismiss: () => {
              if (paymentHandled) return;
              setProcessing(false);
              toast({
                title: 'Payment Cancelled',
                description: 'You cancelled the payment',
              });
            }
          }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.on('payment.failed', (response: any) => {
          console.error('Payment failed:', response.error);
          paymentHandled = true;
          const reason = response?.error?.description || 'Payment could not be processed';
          setProcessing(false);
          try { razorpay.close(); } catch { /* modal may already be closed */ }
          navigate(`/payment-failed?orderId=${encodeURIComponent(orderData.orderId)}`, {
            state: { orderId: orderData.orderId, reason },
          });
        });
        // Cart items carry no slug, so the course id is used as the item / content id here.
        razorpay.open();
      } else {
        // Razorpay is not available. Never mark an order as paid from the browser.
        console.error('Razorpay not available; order left pending', orderData.orderId);
        toast({
          title: 'Payment gateway unavailable',
          description: 'Please try again later or contact support.',
          variant: 'destructive',
        });
        setProcessing(false);
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast({
        title: 'Payment Failed',
        description: error.message || 'Something went wrong',
        variant: 'destructive',
      });
      setProcessing(false);
    }
  };

  return (
    <>
      <SEOHead title="Checkout | Lumora" description="Complete your purchase" />
      <SmartHeader />
      <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0">
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-6 md:mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <Card className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
                <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-5">Your details</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName" className="text-sm font-medium">Full name *</Label>
                    <Input
                      id="fullName"
                      required
                      className="h-11 rounded-xl border-border bg-background"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        className="h-11 rounded-xl border-border bg-background"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium">Mobile number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        className="h-11 rounded-xl border-border bg-background"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="state" className="text-sm font-medium">State</Label>
                      <Input
                        id="state"
                        className="h-11 rounded-xl border-border bg-background"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="city" className="text-sm font-medium">City</Label>
                      <Input
                        id="city"
                        className="h-11 rounded-xl border-border bg-background"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-3 mt-2">
                    <Checkbox
                      id="terms"
                      checked={acceptedTerms}
                      onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                      I agree to the terms and conditions
                    </label>
                  </div>

                  <Button type="submit" className="w-full h-12 text-base rounded-full" size="lg" disabled={processing}>
                    {processing ? 'Processing...' : `Pay ${formatINR(finalAmount)}`}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 order-1 lg:order-2">
              <Card className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6 lg:sticky lg:top-24">
                <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4">Order summary</h2>

                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-4 text-sm">
                      <span className="text-muted-foreground">{item.course_name}</span>
                      <span className="text-foreground font-medium">{formatINR(item.course_price)}</span>
                    </div>
                  ))}

                  <Separator />

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal (incl. GST)</span>
                    <span className="font-semibold">{formatINR(total)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Discount {promoCode && `(${promoCode})`}</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price before GST</span>
                    <span>{formatINR(finalBase)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span>{formatINR(finalGst)}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-baseline text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-2xl [font-family:var(--font-display)] text-primary">{formatINR(finalAmount)}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <BottomNav />
    </>
  );
};

export default Checkout;
