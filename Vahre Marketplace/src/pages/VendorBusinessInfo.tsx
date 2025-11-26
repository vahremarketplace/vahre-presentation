import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const businessInfoSchema = z.object({
  businessName: z.string().trim().min(2, "Business name must be at least 2 characters").max(100, "Business name must be less than 100 characters"),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(500, "Description must be less than 500 characters"),
});

const VendorBusinessInfo = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [businessName, setBusinessName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const maxDescriptionLength = 500;
  const charactersLeft = maxDescriptionLength - description.length;

  const handleContinue = async () => {
    setLoading(true);
    try {
      const validated = businessInfoSchema.parse({
        businessName,
        description,
      });

      // Save business information to profiles table
      if (user) {
        const { error } = await supabase
          .from("profiles")
          .update({
            full_name: validated.businessName,
          })
          .eq("id", user.id);

        if (error) throw error;
      }

      toast.success("Business information saved!");
      navigate("/vendor/photo-upload");
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error("Failed to save business information");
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
            Provide us a little information of your service
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Business Name */}
          <div className="space-y-2">
            <Label htmlFor="businessName" className="text-base font-medium">
              Business Name
            </Label>
            <Input
              id="businessName"
              type="text"
              placeholder="Enter your business name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              maxLength={100}
              className="bg-background h-14 rounded-3xl px-6"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-medium">
              Write about what you do
            </Label>
            <div className="relative">
              <Textarea
                id="description"
                placeholder="Describe your services in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={maxDescriptionLength}
                className="bg-background min-h-[200px] rounded-3xl px-6 py-4 resize-none"
              />
              <div className="absolute bottom-4 right-6 text-sm text-muted-foreground">
                {charactersLeft} Characters left
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            className="w-full h-14 rounded-3xl text-base"
            size="lg"
            disabled={loading || !businessName.trim() || !description.trim()}
          >
            {loading ? "Saving..." : "Continue"}
          </Button>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default VendorBusinessInfo;
