import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Download, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import confetti from 'canvas-confetti';
import { downloadReceipt } from '@/lib/receiptDownload';
import {
  formatReceiptDate,
  formatRupees,
  usePaymentOrder,
  usePaymentOrderId,
  type PaymentReceipt,
} from '@/hooks/usePaymentOrder';
import {
  OrderNotFoundCard,
  PaymentLoadingCard,
  PaymentLookupErrorCard,
  PaymentPageShell,
  PaymentPendingCard,
  PaymentTimeoutCard,
} from '@/components/payment/PaymentStatusViews';

// Print only the receipt card, on a plain white page.
const PRINT_CSS = `
@media print {
  @page { margin: 12mm; }
  body * { visibility: hidden !important; }
  #payment-receipt, #payment-receipt * { visibility: visible !important; }
  #payment-receipt {
    position: absolute; left: 0; top: 0; width: 100%;
    box-shadow: none !important; border: none !important;
    background: #fff !important; color: #000 !important;
  }
  #payment-receipt .receipt-muted { background: #fff !important; border: 1px solid #ddd !important; }
}
`;

const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
  <div className="flex justify-between gap-4 py-1.5">
    <span className={strong ? 'font-semibold' : 'text-muted-foreground'}>{label}</span>
    <span className={strong ? 'text-lg font-semibold [font-family:var(--font-display)] text-primary' : 'font-medium text-right'}>{value}</span>
  </div>
);

const Receipt = ({ receipt }: { receipt: PaymentReceipt }) => {
  const firstSlug = receipt.courses.find((c) => c.slug)?.slug;


  return (
    <Card id="payment-receipt" className="max-w-2xl w-full rounded-2xl border border-border bg-card shadow-soft p-5 md:p-8">
      <style>{PRINT_CSS}</style>
      <div className="text-center mb-6 md:mb-8">
        <CheckCircle className="h-14 w-14 md:h-16 md:w-16 text-success mx-auto mb-4 print:h-10 print:w-10" />
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-2">Payment successful</h1>
        <p className="text-sm text-muted-foreground md:text-base">
          You're enrolled. Here is your receipt.
        </p>
      </div>

      <div className="receipt-muted rounded-xl bg-muted/50 border border-border p-4 md:p-5 mb-5 md:mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Receipt number</p>
            <p className="font-mono font-semibold text-foreground break-all">{receipt.orderId}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Date</p>
            <p className="font-semibold text-foreground">{formatReceiptDate(receipt.completedAt ?? receipt.createdAt)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Payment ID</p>
            <p className="font-mono font-semibold text-foreground break-all">{receipt.gatewayPaymentId ?? '—'}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Student</p>
            <p className="font-semibold text-foreground">{receipt.studentName ?? '—'}</p>
            {receipt.studentEmail && (
              <p className="text-muted-foreground break-all">{receipt.studentEmail}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mb-4 md:mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-2">
          {receipt.courses.length > 1 ? 'Courses' : 'Course'}
        </p>
        {receipt.courses.length > 0 ? (
          <ul className="space-y-2">
            {receipt.courses.map((course) => (
              <li key={course.id || course.name} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success shrink-0" />
                <span className="font-medium">{course.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm">—</p>
        )}
      </div>

      <div className="border-t border-b border-border py-3 mb-6 text-sm">
        {receipt.discount > 0 && (
          <>
            <Row label="Course price (incl. GST)" value={formatRupees(receipt.subtotal)} />
            <Row
              label={receipt.promoCode ? `Discount (${receipt.promoCode})` : 'Discount'}
              value={`− ${formatRupees(receipt.discount)}`}
            />
          </>
        )}
        <Row label="Price before GST" value={formatRupees(receipt.baseAmount)} />
        <Row label="GST 18% (included)" value={formatRupees(receipt.gstAmount)} />
        <div className="border-t border-border mt-2 pt-2">
          <Row label="Total paid" value={formatRupees(receipt.total)} strong />
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center mb-6">
        Lumora · Keep this receipt for your records. Questions?{' '}
        <Link to="/support" className="text-primary underline print:no-underline">Contact support</Link>
      </p>

      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 print:hidden">
        <Button asChild className="flex-1 rounded-full" size="lg">
          <Link to="/my-courses">
            Go to my courses
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button variant="outline" size="lg" className="sm:flex-none rounded-full border-border" onClick={() => downloadReceipt(receipt)}>
          <Download className="mr-2 h-4 w-4" />
          Download receipt
        </Button>
      </div>
      {firstSlug && (
        <p className="text-center text-sm mt-4 print:hidden">
          <Link to={`/learning/${firstSlug}`} className="text-primary font-medium hover:underline">
            Start learning
          </Link>
        </p>
      )}
    </Card>
  );
};

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const orderId = usePaymentOrderId();
  const state = usePaymentOrder(orderId);
  const celebrated = useRef(false);

  useEffect(() => {
    if (state.kind === 'success' && !celebrated.current) {
      celebrated.current = true;
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
    if (state.kind === 'failed') {
      navigate(`/payment-failed?orderId=${encodeURIComponent(state.receipt.orderId)}`, { replace: true });
    }
  }, [state, navigate]);

  let content;
  switch (state.kind) {
    case 'loading':
    case 'failed':
      content = <PaymentLoadingCard />;
      break;
    case 'pending':
      content = <PaymentPendingCard orderId={state.orderId} />;
      break;
    case 'timeout':
      content = <PaymentTimeoutCard orderId={state.orderId} />;
      break;
    case 'error':
      content = <PaymentLookupErrorCard orderId={state.orderId} />;
      break;
    case 'success':
      content = <Receipt receipt={state.receipt} />;
      break;
    case 'no-order':
      content = <OrderNotFoundCard />;
      break;
    case 'not-found':
      content = <OrderNotFoundCard orderId={state.orderId} />;
      break;
  }

  return (
    <PaymentPageShell
      title={state.kind === 'success' ? 'Payment Successful | Lumora' : 'Payment | Lumora'}
      description="Your Lumora payment receipt"
    >
      {content}
    </PaymentPageShell>
  );
};

export default PaymentSuccess;
