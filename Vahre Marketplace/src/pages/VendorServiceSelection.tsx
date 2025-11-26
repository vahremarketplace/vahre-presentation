import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { z } from "zod";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const serviceCategories = [
  "Fashion Designer",
  "Fashion Stylists",
  "Tailor",
  "Makeup Artist",
  "DJ / MC",
  "Food Vendors / Caterer",
  "Other",
];

const serviceSchema = z.object({
  categories: z.array(z.string()).min(1, "Please select at least one service category"),
  customService: z.string().trim().max(200, "Service description must be less than 200 characters").optional(),
});

const VendorServiceSelection = () => {
  const navigate = useNavigate();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [customServices, setCustomServices] = useState<string[]>([]);
  const [customServiceInput, setCustomServiceInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleAddCustomService = () => {
    const trimmed = customServiceInput.trim();
    if (trimmed && trimmed.length <= 200) {
      setCustomServices((prev) => [...prev, trimmed]);
      setCustomServiceInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCustomService();
    }
  };

  const removeCustomService = (service: string) => {
    setCustomServices((prev) => prev.filter((s) => s !== service));
  };

  const handleContinue = async () => {
    setLoading(true);
    try {
      const validated = serviceSchema.parse({
        categories: [...selectedServices, ...customServices],
        customService: customServices.join(", "),
      });

      // TODO: Save service selection to database
      toast.success("Service preferences saved!");
      navigate("/vendor/business-info");
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error("Failed to save service selection");
      }
    } finally {
      setLoading(false);
    }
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

      <div className="w-full max-w-3xl relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-in fade-in duration-700">
          <img src={vendorLogoImg} alt="Vahre Vendor" className="w-48 h-auto" />
        </div>

        <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-3xl font-display">
            Tell Us About Your Service
          </CardTitle>
          <CardDescription className="text-base">
            Select the services you render
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Service Category Pills */}
          <div className="flex flex-wrap gap-3 justify-center">
            {serviceCategories.map((service) => (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className={`
                  px-6 py-3 rounded-full font-body text-sm transition-all
                  ${
                    selectedServices.includes(service)
                      ? "bg-vahre-blue text-white border-2 border-vahre-blue"
                      : "bg-transparent text-foreground border-2 border-muted-foreground/30 hover:border-vahre-blue/50"
                  }
                `}
              >
                {service}
              </button>
            ))}
            {customServices.map((service) => (
              <button
                key={service}
                type="button"
                onClick={() => removeCustomService(service)}
                className="px-6 py-3 rounded-full font-body text-sm transition-all bg-vahre-blue text-white border-2 border-vahre-blue relative group"
              >
                {service}
                <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">×</span>
              </button>
            ))}
          </div>

          {/* Can't find yours link */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowCustomInput(!showCustomInput)}
              className="text-vahre-blue hover:text-vahre-indigo text-sm font-body transition-colors"
            >
              can't find yours?
            </button>
          </div>

          {/* Custom Service Input - shows when "can't find yours?" is clicked */}
          {showCustomInput && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="customService">Your Service</Label>
              <Input
                id="customService"
                type="text"
                placeholder="Type your service and press Enter..."
                value={customServiceInput}
                onChange={(e) => setCustomServiceInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={200}
                className="bg-background"
              />
            </div>
          )}

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            className="w-full"
            size="lg"
            disabled={loading || (selectedServices.length === 0 && customServices.length === 0)}
          >
            {loading ? "Saving..." : "Continue"}
          </Button>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default VendorServiceSelection;
