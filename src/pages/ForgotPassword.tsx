import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { SEOHead } from '@/components/SEO';
import { useToast } from '@/hooks/use-toast';
import { useForgotPassword } from '@/hooks/useForgotPassword';
import { ArrowLeft, Mail, KeyRound, CheckCircle, Loader2 } from 'lucide-react';
import { LumoraWordmark } from "@/components/redesign/LumoraWordmark";
import { BottomNav } from '@/components/mobile/BottomNav';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    step,
    loading,
    error,
    email,
    setEmail,
    sendOTP,
    verifyOTP,
    resetPassword,
    goBack,
    reset,
  } = useForgotPassword();

  const [otpValue, setOtpValue] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer for OTP expiry
  useEffect(() => {
    if (step === 'otp') {
      setCountdown(300); // 5 minutes
      setCanResend(false);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Enable resend after 30 seconds
      const resendTimer = setTimeout(() => setCanResend(true), 30000);

      return () => {
        clearInterval(timer);
        clearTimeout(resendTimer);
      };
    }
  }, [step]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await sendOTP();
    if (success) {
      toast({
        title: 'OTP Sent',
        description: 'Check your email for the verification code.',
      });
    }
  };

  const handleVerifyOTP = async () => {
    if (otpValue.length !== 6) return;
    const success = await verifyOTP(otpValue);
    if (success) {
      setOtpValue('');
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast({
        title: 'Passwords do not match',
        description: 'Please make sure both passwords are the same.',
        variant: 'destructive',
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: 'Password too short',
        description: 'Password must be at least 6 characters.',
        variant: 'destructive',
      });
      return;
    }

    const success = await resetPassword(newPassword);
    if (success) {
      toast({
        title: 'Password Reset Successful',
        description: 'You can now login with your new password.',
      });
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    setOtpValue('');
    const success = await sendOTP();
    if (success) {
      toast({
        title: 'OTP Resent',
        description: 'A new verification code has been sent to your email.',
      });
    }
  };

  return (
    <>
      <SEOHead
        title="Reset Password | Lumora"
        description="Reset your Lumora account password"
      />
      <div className="min-h-screen bg-background md:bg-gradient-hero flex items-start pt-10 md:items-center md:pt-0 justify-center p-4 pb-24 md:pb-4">
        <Card className="w-full max-w-md p-6 md:p-8 border-0 bg-transparent shadow-none md:rounded-2xl md:border md:border-border md:bg-card md:shadow-soft">
          <div className="text-center mb-6">
            <LumoraWordmark />
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
              <span className="md:hidden">Reset your password</span>
              <span className="hidden md:inline">Reset your password</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {step === 'email' && (
                <>
                  <span className="md:hidden">Enter your account email and we'll send you a code.</span>
                  <span className="hidden md:inline">Enter your account email and we'll send you a code.</span>
                </>
              )}
              {step === 'otp' && 'Enter the 6-digit code from your email.'}
              {step === 'password' && 'Choose a new password.'}
              {step === 'success' && 'Your password has been reset successfully'}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border p-3 text-sm bg-destructive/10 text-destructive border-destructive/30">
              {error}
            </div>
          )}

          {/* Step 1: Enter Email */}
          {step === 'email' && (
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm">Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl border-border bg-background pl-10"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11 rounded-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send code'
                )}
              </Button>

              <Link
                to="/auth"
                className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to log in
              </Link>
            </form>
          )}

          {/* Step 2: Enter OTP */}
          {step === 'otp' && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Code sent to <span className="font-medium text-foreground">{email}</span>
                </p>
                {countdown > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Code expires in <span className="font-mono font-medium text-foreground">{formatTime(countdown)}</span>
                  </p>
                )}
              </div>

              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otpValue}
                  onChange={setOtpValue}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button
                onClick={handleVerifyOTP}
                className="w-full h-11 rounded-full"
                disabled={loading || otpValue.length !== 6}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  'Verify code'
                )}
              </Button>

              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={goBack}
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Use a different email
                </button>
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={!canResend || loading}
                  className={`transition-colors ${
                    canResend ? 'text-primary hover:text-primary/80 font-medium' : 'text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  {canResend ? 'Resend code' : 'Resend available in 30s'}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Set New Password */}
          {step === 'password' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <Label htmlFor="new-password" className="text-sm">New password</Label>
                <div className="relative mt-1">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-11 rounded-xl border-border bg-background pl-10"
                    minLength={6}
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  At least 6 characters
                </p>
              </div>

              <div>
                <Label htmlFor="confirm-password" className="text-sm">Confirm new password</Label>
                <div className="relative mt-1">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-11 rounded-xl border-border bg-background pl-10"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11 rounded-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save new password'
                )}
              </Button>

              <button
                type="button"
                onClick={goBack}
                className="flex items-center justify-center gap-1 w-full text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </form>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle className="h-7 w-7 text-success" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Password updated</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  You can now log in with your new password.
                </p>
              </div>
              <Button onClick={() => navigate('/auth')} className="w-full h-11 rounded-full">
                Go to log in
              </Button>
            </div>
          )}
        </Card>
      </div>
      <BottomNav />
    </>
  );
};

export default ForgotPassword;
