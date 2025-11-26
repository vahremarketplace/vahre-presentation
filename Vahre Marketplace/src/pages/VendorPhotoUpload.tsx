import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { User, Upload } from "lucide-react";
import vendorLogoImg from "@/assets/vendor-logo.png";
import abstractBg from "@/assets/abstract-bg-1.png";
import abstractDecoration from "@/assets/abstract-decoration.png";

const VendorPhotoUpload = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [businessName, setBusinessName] = useState("Your Business");

  // Fetch business name from profiles
  useEffect(() => {
    const fetchBusinessName = async () => {
      if (user) {
        const { data, error } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .single();

        if (!error && data?.full_name) {
          setBusinessName(data.full_name);
        }
      }
    };

    fetchBusinessName();
  }, [user]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be less than 5MB");
        return;
      }

      setPhotoFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!photoFile || !user) return;

    setUploading(true);
    try {
      // Upload to Supabase Storage
      const fileExt = photoFile.name.split(".").pop();
      const fileName = `${user.id}/profile.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("vendor-photos")
        .upload(fileName, photoFile, {
          upsert: true,
          contentType: photoFile.type,
        });

      if (uploadError) throw uploadError;

      // Update profile with photo URL
      const { data: { publicUrl } } = supabase.storage
        .from("vendor-photos")
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: publicUrl })
        .eq("id", user.id);

      if (updateError) throw updateError;

      toast.success("Photo uploaded successfully!");
      navigate("/vendor/kyc-verification");
    } catch (error: any) {
      console.error("Upload error:", error);
      toast.error(error.message || "Failed to upload photo");
    } finally {
      setUploading(false);
    }
  };

  const handleSkip = () => {
    navigate("/vendor/kyc-verification");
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

      <div className="w-full max-w-2xl relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-in fade-in duration-700">
          <img src={vendorLogoImg} alt="Vahre Vendor" className="w-48 h-auto" />
        </div>

        <Card className="shadow-luxe animate-in fade-in slide-in-from-bottom-4 duration-700 bg-card/80 backdrop-blur-md">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-3xl font-display">
            Welcome to Vahre, {businessName}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Photo Upload Circle */}
          <div className="flex justify-center">
            <label
              htmlFor="photo-upload"
              className="relative cursor-pointer group"
            >
              <div className="w-48 h-48 rounded-full border-4 border-dashed border-vahre-blue/40 flex flex-col items-center justify-center bg-background hover:border-vahre-blue transition-colors">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile preview"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <>
                    <User className="w-12 h-12 text-muted-foreground mb-2" />
                    <span className="text-sm font-body text-foreground">Add Photo</span>
                  </>
                )}
              </div>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={!photoFile || uploading}
            className="w-full h-14 rounded-3xl text-base"
            size="lg"
          >
            {uploading ? (
              <>
                <Upload className="w-5 h-5 mr-2 animate-pulse" />
                Uploading...
              </>
            ) : (
              "Upload"
            )}
          </Button>

          {/* Skip Link */}
          <div className="text-center">
            <button
              type="button"
              onClick={handleSkip}
              className="text-vahre-blue hover:text-vahre-indigo text-base font-body transition-colors"
            >
              Skip
            </button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default VendorPhotoUpload;
