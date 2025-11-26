import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Upload, FileText, X } from "lucide-react";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const VendorKYCVerification = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [country, setCountry] = useState("US");
  const [accountType, setAccountType] = useState("");
  const [identityType, setIdentityType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentPreview, setDocumentPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file");
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image must be less than 10MB");
        return;
      }

      setDocumentFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setDocumentPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteDocument = () => {
    setDocumentFile(null);
    setDocumentPreview(null);
    toast.success("Document removed");
  };

  const handleContinue = async () => {
    if (!accountType) {
      toast.error("Please select a preferred account");
      return;
    }

    if (!identityType) {
      toast.error("Please select an identity type");
      return;
    }

    if (!idNumber.trim()) {
      toast.error("Please enter your ID number");
      return;
    }

    if (!documentFile) {
      toast.error("Please upload your identity document");
      return;
    }

    if (!user) return;

    setLoading(true);
    try {
      // Upload document to Supabase Storage
      const fileExt = documentFile.name.split(".").pop();
      const fileName = `${user.id}/${identityType}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("kyc-documents")
        .upload(fileName, documentFile, {
          upsert: true,
          contentType: documentFile.type,
        });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("kyc-documents")
        .getPublicUrl(fileName);

      // Save KYC information to database
      const { error: insertError } = await supabase
        .from("vendor_kyc_documents")
        .upsert({
          user_id: user.id,
          country,
          account_type: accountType,
          identity_type: identityType,
          id_number: idNumber.trim(),
          document_url: publicUrl,
          status: "pending",
        });

      if (insertError) throw insertError;

      toast.success("Verification documents submitted successfully!");
      navigate("/vendor/verification-pending");
    } catch (error: any) {
      console.error("KYC save error:", error);
      toast.error(error.message || "Failed to save verification information");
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
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-display">
            Welcome, {user?.user_metadata?.full_name || user?.email}
          </CardTitle>
          <CardDescription className="text-base">
            Verify and Register your business account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Issuing Country/Region */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Issuing Country/Region</Label>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="h-14">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US">🇺🇸 United States</SelectItem>
                <SelectItem value="NG">🇳🇬 Nigeria</SelectItem>
                <SelectItem value="GB">🇬🇧 United Kingdom</SelectItem>
                <SelectItem value="CA">🇨🇦 Canada</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Select Preferred Account */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Preferred Account</Label>
            <RadioGroup value={accountType} onValueChange={setAccountType} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`relative flex items-center space-x-4 p-6 rounded-2xl border-2 cursor-pointer transition-colors ${
                accountType === "nigerian" ? "border-primary bg-primary/5" : "border-border hover:border-border/60"
              }`}>
                <RadioGroupItem value="nigerian" id="nigerian" className="shrink-0" />
                <Label htmlFor="nigerian" className="cursor-pointer flex items-center space-x-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    N
                  </div>
                  <span className="text-base font-medium">Nigerian Bank</span>
                </Label>
              </div>

              <div className={`relative flex items-center space-x-4 p-6 rounded-2xl border-2 cursor-pointer transition-colors ${
                accountType === "us" ? "border-primary bg-primary/5" : "border-border hover:border-border/60"
              }`}>
                <RadioGroupItem value="us" id="us" className="shrink-0" />
                <Label htmlFor="us" className="cursor-pointer flex items-center space-x-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary-foreground font-semibold">
                    $
                  </div>
                  <span className="text-base font-medium">United States Bank</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Select Identity Type */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Identity Type</Label>
            <RadioGroup value={identityType} onValueChange={setIdentityType} className="space-y-3">
              <div className={`flex items-center space-x-4 p-5 rounded-2xl border-2 cursor-pointer transition-colors ${
                identityType === "national_id" ? "border-primary bg-primary/5" : "border-border hover:border-border/60"
              }`}>
                <RadioGroupItem value="national_id" id="national_id" />
                <Label htmlFor="national_id" className="cursor-pointer text-base font-medium flex-1">
                  NATIONAL ID
                </Label>
              </div>

              <div className={`flex items-center space-x-4 p-5 rounded-2xl border-2 cursor-pointer transition-colors ${
                identityType === "passport" ? "border-primary bg-primary/5" : "border-border hover:border-border/60"
              }`}>
                <RadioGroupItem value="passport" id="passport" />
                <Label htmlFor="passport" className="cursor-pointer text-base font-medium flex-1">
                  PASSPORT
                </Label>
              </div>

              <div className={`flex items-center space-x-4 p-5 rounded-2xl border-2 cursor-pointer transition-colors ${
                identityType === "drivers_license" ? "border-primary bg-primary/5" : "border-border hover:border-border/60"
              }`}>
                <RadioGroupItem value="drivers_license" id="drivers_license" />
                <Label htmlFor="drivers_license" className="cursor-pointer text-base font-medium flex-1">
                  DRIVER'S LICENSE
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* ID Number Field */}
          <div className="space-y-3">
            <Label htmlFor="id-number" className="text-base font-semibold">
              ID Number
            </Label>
            <Input
              id="id-number"
              type="text"
              placeholder="Enter your ID number"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              className="h-12 text-base"
            />
          </div>

          {/* Document Upload */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Upload Identity Document</Label>
            <div className="flex flex-col items-center space-y-4">
              <label
                htmlFor="document-upload"
                className="relative cursor-pointer group w-full"
              >
                <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center bg-background hover:border-primary/60 transition-colors p-6">
                  {documentPreview ? (
                    <div className="relative w-full">
                      <img
                        src={documentPreview}
                        alt="Document preview"
                        className="w-full max-h-[300px] object-contain rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDeleteDocument();
                        }}
                        className="absolute top-2 right-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-full p-2 shadow-medium transition-all duration-200 hover:scale-110"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-muted-foreground mb-3" />
                      <span className="text-base font-medium text-foreground mb-1">
                        Click to upload document
                      </span>
                      <span className="text-sm text-muted-foreground">
                        PNG, JPG or PDF (max. 10MB)
                      </span>
                    </>
                  )}
                </div>
                <input
                  id="document-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
              {documentFile && (
                <p className="text-sm text-muted-foreground">
                  Selected: {documentFile.name}
                </p>
              )}
            </div>
          </div>

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            disabled={loading || !documentFile}
            className="w-full h-14 rounded-3xl text-base"
            size="lg"
          >
            {loading ? "Submitting..." : "Continue"}
          </Button>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default VendorKYCVerification;
