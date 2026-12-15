import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Loader2, SearchX, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SEOHead } from '@/components/SEO';
import { SmartHeader } from '@/components/SmartHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';

/** Page frame shared by the payment result screens. Chrome is hidden when printing. */
export const PaymentPageShell = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) => (
  <>
    <SEOHead title={title} description={description} />
    <div className="print:hidden">
      <SmartHeader />
    </div>
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 pb-24 md:pb-8 print:min-h-0 print:block print:p-0">
      {children}
    </div>
    <div className="print:hidden">
      <Footer />
      <BottomNav />
    </div>
  </>
);

const OrderIdLine = ({ orderId }: { orderId: string }) => (
  <div className="rounded-xl bg-muted/50 border border-border p-3 my-4">
    <p className="text-xs text-muted-foreground">Order ID</p>
    <p className="font-mono font-semibold break-all">{orderId}</p>
  </div>
);

export const PaymentLoadingCard = ({ text = 'Loading your order...' }: { text?: string }) => (
  <div className="text-center space-y-4">
    <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
    <p className="text-base text-muted-foreground">{text}</p>
  </div>
);

export const PaymentPendingCard = ({ orderId }: { orderId: string }) => (
  <Card className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center">
    <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
    <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-2">Confirming your payment...</h1>
    <p className="text-sm text-muted-foreground">
      This can take a few seconds. Please keep this page open.
    </p>
    <OrderIdLine orderId={orderId} />
  </Card>
);

export const PaymentTimeoutCard = ({
  orderId,
  children,
}: {
  orderId: string;
  children?: ReactNode;
}) => (
  <Card className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center">
    <Clock className="h-12 w-12 mx-auto mb-4 text-warning" />
    <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-2">We're still confirming your payment</h1>
    <p className="text-sm text-muted-foreground">
      We haven't received a confirmation for this order yet. Once it is confirmed, your course
      will appear in My Courses.
    </p>
    <OrderIdLine orderId={orderId} />
    <p className="text-sm text-muted-foreground mb-6">
      If you were charged, <Link to="/support" className="text-primary underline">contact support</Link> with
      this order ID.
    </p>
    <div className="space-y-3">
      <Button asChild className="w-full rounded-full" size="lg">
        <Link to="/my-courses">Go to my courses</Link>
      </Button>
      {children}
    </div>
  </Card>
);

export const OrderNotFoundCard = ({ orderId }: { orderId?: string | null }) => (
  <Card className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center">
    <SearchX className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
    <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-2">Order not found</h1>
    <p className="text-sm text-muted-foreground mb-6">
      We couldn't find this order on your account. Check that you're logged in with the account
      you paid from.
    </p>
    <div className="space-y-3">
      <Button asChild className="w-full rounded-full" size="lg">
        <Link to="/my-courses">Go to my courses</Link>
      </Button>
      <Button asChild variant="outline" className="w-full rounded-full border-border">
        <Link to="/support">Contact support</Link>
      </Button>
    </div>
    {orderId ? <p className="text-xs text-muted-foreground mt-4 break-all">Reference: {orderId}</p> : null}
  </Card>
);

export const PaymentLookupErrorCard = ({ orderId }: { orderId: string }) => (
  <Card className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center">
    <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-warning" />
    <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-2">Couldn't load your order</h1>
    <p className="text-sm text-muted-foreground">
      Check your connection and reload the page.
    </p>
    <OrderIdLine orderId={orderId} />
    <div className="space-y-3">
      <Button className="w-full rounded-full" size="lg" onClick={() => window.location.reload()}>
        Reload page
      </Button>
      <Button asChild variant="outline" className="w-full rounded-full border-border">
        <Link to="/support">Contact support</Link>
      </Button>
    </div>
  </Card>
);
