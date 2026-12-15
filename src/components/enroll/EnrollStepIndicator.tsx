import { Check, UserCheck, CreditCard } from 'lucide-react';

interface EnrollStepIndicatorProps {
  currentStep: 'auth' | 'payment';
}

export const EnrollStepIndicator = ({ currentStep }: EnrollStepIndicatorProps) => {
  const isPayment = currentStep === 'payment';

  return (
    <div className="flex items-center justify-center gap-3 mb-6 md:mb-8">
      {/* Step 1 */}
      <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
        isPayment ? 'bg-success/10 text-success border-success/30' : 'bg-primary text-primary-foreground border-primary'
      }`}>
        {isPayment ? <Check className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
        <span className="hidden sm:inline">Your account</span>
        <span className="sm:hidden">1</span>
      </div>

      {/* Connector */}
      <div className={`w-10 h-0.5 rounded-full ${isPayment ? 'bg-primary' : 'bg-border'}`} />

      {/* Step 2 */}
      <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
        isPayment ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-muted-foreground border-border'
      }`}>
        <CreditCard className="h-4 w-4" />
        <span className="hidden sm:inline">Payment</span>
        <span className="sm:hidden">2</span>
      </div>
    </div>
  );
};
