import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Clock, CheckCircle2 } from "lucide-react";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const VendorVerificationPending = () => {
  const navigate = useNavigate();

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

      <div className="w-full max-w-2xl relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-in fade-in duration-700">
          <img src={vendorLogoImg} alt="Vahre Vendor" className="w-48 h-auto" />
        </div>

        <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-display font-semibold">
              Verification In Progress
            </CardTitle>
            <CardDescription className="text-base">
              Thank you for submitting your information
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Verification Timeline */}
          <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
            <div className="flex items-start space-x-4">
              <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-display font-semibold">
                  What happens next?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our team will carefully review your submitted documents and information. 
                  You will be notified of our decision within 48 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="space-y-4">
            <h3 className="text-lg font-display font-semibold">
              While you wait
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start space-x-3">
                <span className="text-primary mt-1">•</span>
                <span>Check your email for verification updates</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-primary mt-1">•</span>
                <span>Ensure your contact information is up to date</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-primary mt-1">•</span>
                <span>Prepare your service listings and portfolio</span>
              </li>
            </ul>
          </div>

          {/* Action Button */}
          <Button
            onClick={() => navigate("/dashboard")}
            className="w-full h-14 rounded-3xl text-base"
            size="lg"
          >
            Go to Dashboard
          </Button>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default VendorVerificationPending;
