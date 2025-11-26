import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";
import vahreLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const countries = [
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "CA", name: "Canada", flag: "🇨🇦" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
  { code: "DE", name: "Germany", flag: "🇩🇪" },
  { code: "FR", name: "France", flag: "🇫🇷" },
  { code: "IT", name: "Italy", flag: "🇮🇹" },
  { code: "ES", name: "Spain", flag: "🇪🇸" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱" },
  { code: "SE", name: "Sweden", flag: "🇸🇪" },
  { code: "NO", name: "Norway", flag: "🇳🇴" },
  { code: "DK", name: "Denmark", flag: "🇩🇰" },
  { code: "FI", name: "Finland", flag: "🇫🇮" },
  { code: "IE", name: "Ireland", flag: "🇮🇪" },
  { code: "BE", name: "Belgium", flag: "🇧🇪" },
  { code: "AT", name: "Austria", flag: "🇦🇹" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭" },
  { code: "PT", name: "Portugal", flag: "🇵🇹" },
  { code: "GR", name: "Greece", flag: "🇬🇷" },
  { code: "PL", name: "Poland", flag: "🇵🇱" },
  { code: "CZ", name: "Czech Republic", flag: "🇨🇿" },
  { code: "HU", name: "Hungary", flag: "🇭🇺" },
  { code: "RO", name: "Romania", flag: "🇷🇴" },
  { code: "BG", name: "Bulgaria", flag: "🇧🇬" },
  { code: "HR", name: "Croatia", flag: "🇭🇷" },
  { code: "SI", name: "Slovenia", flag: "🇸🇮" },
  { code: "SK", name: "Slovakia", flag: "🇸🇰" },
  { code: "LT", name: "Lithuania", flag: "🇱🇹" },
  { code: "LV", name: "Latvia", flag: "🇱🇻" },
  { code: "EE", name: "Estonia", flag: "🇪🇪" },
  { code: "JP", name: "Japan", flag: "🇯🇵" },
  { code: "KR", name: "South Korea", flag: "🇰🇷" },
  { code: "CN", name: "China", flag: "🇨🇳" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "SG", name: "Singapore", flag: "🇸🇬" },
  { code: "HK", name: "Hong Kong", flag: "🇭🇰" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿" },
  { code: "BR", name: "Brazil", flag: "🇧🇷" },
  { code: "MX", name: "Mexico", flag: "🇲🇽" },
  { code: "AR", name: "Argentina", flag: "🇦🇷" },
  { code: "CL", name: "Chile", flag: "🇨🇱" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "IL", name: "Israel", flag: "🇮🇱" },
  { code: "TR", name: "Turkey", flag: "🇹🇷" },
];

const Welcome = () => {
  const { user, userRole, loading } = useAuth();
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleVendorContinue = () => {
    if (!selectedCountry) return;
    // Store country selection and navigate to service selection
    navigate("/vendor/service-selection");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-body">Loading...</p>
        </div>
      </div>
    );
  }

  // Vendor welcome flow
  if (userRole === "vendor") {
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
            <img src={vahreLogoImg} alt="Vahre" className="w-48 h-auto" />
          </div>

          <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
          <CardHeader className="text-center space-y-4">
            <CardTitle className="text-3xl font-display">
              Welcome, {user?.user_metadata?.full_name || "Vendor"}
            </CardTitle>
            <CardDescription className="text-base">
              Verify and Register your business account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="country">Select Country</Label>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger id="country" className="w-full bg-background">
                  <SelectValue placeholder="Choose your country" />
                </SelectTrigger>
                <SelectContent side="bottom" align="start" className="bg-background z-50">
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl w-8 h-8 flex items-center justify-center rounded-full bg-muted">
                          {country.flag}
                        </span>
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={handleVendorContinue}
              className="w-full"
              size="lg"
              disabled={!selectedCountry}
            >
              Continue
            </Button>
          </CardContent>
        </Card>
        </div>
      </div>
    );
  }

  // Buyer welcome flow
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
          <img src={vahreLogoImg} alt="Vahre" className="w-48 h-auto" />
        </div>

        <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-display">Welcome to Vahre!</CardTitle>
          <CardDescription className="text-base">
            Your account has been successfully verified and you're all set to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button 
            onClick={() => navigate("/dashboard")} 
            className="w-full"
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

export default Welcome;
