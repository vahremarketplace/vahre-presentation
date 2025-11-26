import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import VendorAuth from "./pages/VendorAuth";
import Dashboard from "./pages/Dashboard";
import Welcome from "./pages/Welcome";
import VendorServiceSelection from "./pages/VendorServiceSelection";
import VendorBusinessInfo from "./pages/VendorBusinessInfo";
import VendorPhotoUpload from "./pages/VendorPhotoUpload";
import VendorKYCVerification from "./pages/VendorKYCVerification";
import VendorVerificationPending from "./pages/VendorVerificationPending";
import VerifyEmail from "./pages/VerifyEmail";
import EmailVerified from "./pages/EmailVerified";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/auth/vendor" element={<VendorAuth />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/email-verified" element={<EmailVerified />} />
            <Route
              path="/welcome"
              element={
                <ProtectedRoute>
                  <Welcome />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/service-selection"
              element={
                <ProtectedRoute allowedRoles={["vendor"]}>
                  <VendorServiceSelection />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/business-info"
              element={
                <ProtectedRoute allowedRoles={["vendor"]}>
                  <VendorBusinessInfo />
                </ProtectedRoute>
              }
            />
              <Route
                path="/vendor/photo-upload"
                element={
                  <ProtectedRoute allowedRoles={["vendor"]}>
                    <VendorPhotoUpload />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/vendor/kyc-verification"
                element={
                  <ProtectedRoute allowedRoles={["vendor"]}>
                    <VendorKYCVerification />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/vendor/verification-pending"
                element={
                  <ProtectedRoute allowedRoles={["vendor"]}>
                    <VendorVerificationPending />
                  </ProtectedRoute>
                }
              />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
