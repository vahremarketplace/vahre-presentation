import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, User, ShoppingBag, Store, Shield } from "lucide-react";
import vahreLogoImg from "@/assets/vendor-logo.png";
import BuyerHomepage from "./BuyerHomepage";

const Dashboard = () => {
  const { user, userRole, signOut } = useAuth();

  // Route buyers to their specific homepage
  if (userRole === "buyer") {
    return <BuyerHomepage />;
  }

  const getRoleIcon = () => {
    switch (userRole) {
      case "admin":
        return <Shield className="w-8 h-8 text-vahre-blue" />;
      case "vendor":
        return <Store className="w-8 h-8 text-vahre-blue" />;
      default:
        return <User className="w-8 h-8 text-vahre-blue" />;
    }
  };

  const getRoleTitle = () => {
    switch (userRole) {
      case "admin":
        return "Admin Dashboard";
      case "vendor":
        return "Vendor Dashboard";
      default:
        return "Dashboard";
    }
  };

  const getRoleDescription = () => {
    switch (userRole) {
      case "admin":
        return "Manage users, vendors, and platform settings";
      case "vendor":
        return "Manage your services, bookings, and earnings";
      default:
        return "Welcome to Vahre";
    }
  };

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-soft">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <img src={vahreLogoImg} alt="Vahre" className="h-8 w-auto" />
            <Button variant="ghost" onClick={signOut} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 md:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <Card className="mb-8 shadow-soft animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-vahre-indigo/10 to-vahre-blue/10 flex items-center justify-center">
                  {getRoleIcon()}
                </div>
                <div>
                  <CardTitle className="text-3xl font-display mb-2">
                    {getRoleTitle()}
                  </CardTitle>
                  <p className="text-muted-foreground font-body">
                    {getRoleDescription()}
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* User Info */}
          <Card className="shadow-soft animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            <CardHeader>
              <CardTitle className="text-xl font-display">
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-muted-foreground font-body">Email</span>
                <span className="font-body font-medium">{user?.email}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-muted-foreground font-body">Role</span>
                <span className="font-body font-medium capitalize">
                  {userRole}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-muted-foreground font-body">
                  User ID
                </span>
                <span className="font-body font-medium text-sm text-muted-foreground">
                  {user?.id.slice(0, 8)}...
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Role-specific content placeholder */}
          <div className="mt-8 p-8 border-2 border-dashed border-border rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <p className="text-muted-foreground font-body">
              Your {userRole} features will appear here
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
