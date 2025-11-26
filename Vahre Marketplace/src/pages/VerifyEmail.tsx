import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Mail, RefreshCw } from "lucide-react";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [resending, setResending] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [lastResendTime, setLastResendTime] = useState<number | null>(null);

  const COOLDOWN_DURATION = 60; // 60 seconds between resends
  const MAX_RESEND_ATTEMPTS = 5; // Maximum 5 resend attempts

  // Initialize cooldown from localStorage
  useEffect(() => {
    const savedLastResend = localStorage.getItem("lastEmailResend");
    const savedResendCount = localStorage.getItem("resendCount");
    
    if (savedLastResend) {
      const lastResend = parseInt(savedLastResend);
      const now = Date.now();
      const elapsed = Math.floor((now - lastResend) / 1000);
      const remaining = Math.max(0, COOLDOWN_DURATION - elapsed);
      
      if (remaining > 0) {
        setCooldownSeconds(remaining);
      }
      setLastResendTime(lastResend);
    }

    if (savedResendCount) {
      setResendCount(parseInt(savedResendCount));
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (cooldownSeconds > 0) {
      const timer = setTimeout(() => {
        setCooldownSeconds(cooldownSeconds - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldownSeconds]);

  const handleResendEmail = async () => {
    if (!user?.email) {
      toast.error("No email address found");
      return;
    }

    if (cooldownSeconds > 0) {
      toast.error(`Please wait ${cooldownSeconds} seconds before resending`);
      return;
    }

    if (resendCount >= MAX_RESEND_ATTEMPTS) {
      toast.error("Maximum resend attempts reached. Please contact support if you need assistance.");
      return;
    }

    setResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: user.email,
      });

      if (error) throw error;

      const now = Date.now();
      const newCount = resendCount + 1;
      
      // Update state and localStorage
      setLastResendTime(now);
      setResendCount(newCount);
      setCooldownSeconds(COOLDOWN_DURATION);
      localStorage.setItem("lastEmailResend", now.toString());
      localStorage.setItem("resendCount", newCount.toString());

      toast.success(`Verification email sent! (${newCount}/${MAX_RESEND_ATTEMPTS})`);
    } catch (error: any) {
      console.error("Resend error:", error);
      toast.error(error.message || "Failed to resend verification email");
    } finally {
      setResending(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-vahre-grey via-white to-vahre-grey/80 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Illustrations */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={abstractBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <img
          src={abstractDecoration}
          alt=""
          className="w-full h-full object-cover opacity-20 animate-pulse"
          style={{ animationDuration: "8s" }}
        />
      </div>

      {/* Gradient Blurs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-vahre-blue/30 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-vahre-indigo/30 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-in fade-in duration-700">
          <img src={vendorLogoImg} alt="Vahre" className="w-48 h-auto" />
        </div>

        <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-vahre-blue/10 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-vahre-blue" />
            </div>
            <CardTitle className="text-3xl font-display">
              Verify Your Email
            </CardTitle>
            <CardDescription className="text-base">
              We've sent a verification email to{" "}
              <span className="font-semibold text-foreground">{user?.email}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3 text-center">
              <p className="text-sm text-muted-foreground font-body">
                Please check your inbox and click the verification link to continue.
              </p>
              <p className="text-sm text-muted-foreground font-body">
                If you don't see the email, check your spam folder.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleResendEmail}
                disabled={resending || cooldownSeconds > 0 || resendCount >= MAX_RESEND_ATTEMPTS}
                className="w-full"
                size="lg"
                variant="default"
              >
                {resending ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : cooldownSeconds > 0 ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Wait {cooldownSeconds}s
                  </>
                ) : resendCount >= MAX_RESEND_ATTEMPTS ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Max Attempts Reached
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Resend Verification Email {resendCount > 0 ? `(${resendCount}/${MAX_RESEND_ATTEMPTS})` : ''}
                  </>
                )}
              </Button>

              <Button
                onClick={handleSignOut}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Sign Out
              </Button>
            </div>

            <div className="pt-4 border-t border-border/40">
              {resendCount >= MAX_RESEND_ATTEMPTS ? (
                <p className="text-xs text-center text-destructive font-body">
                  Maximum resend attempts reached. Please contact support if you need assistance.
                </p>
              ) : cooldownSeconds > 0 ? (
                <p className="text-xs text-center text-muted-foreground font-body">
                  You can resend the verification email in {cooldownSeconds} seconds.
                </p>
              ) : (
                <p className="text-xs text-center text-muted-foreground font-body">
                  After verifying your email, please refresh this page or log in again to continue.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VerifyEmail;
