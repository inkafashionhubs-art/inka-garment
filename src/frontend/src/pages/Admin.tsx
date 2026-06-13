import AdminDashboard from "@/components/AdminDashboard";
import { Button } from "@/components/ui/button";
import { useIsAdmin } from "@/hooks/useSiteContent";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Lock, LogIn } from "lucide-react";

export default function AdminPage() {
  const { isAuthenticated, login, isInitializing, isLoggingIn, clear } =
    useInternetIdentity();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  if (!isAuthenticated) {
    return (
      <div
        data-ocid="admin.page"
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7 text-secondary-foreground/60" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-3">
            Admin Access Required
          </h1>
          <p className="text-muted-foreground mb-8">
            Sign in with Internet Identity to access the admin control panel.
          </p>
          <Button
            data-ocid="admin.login_button"
            size="lg"
            onClick={() => {
              login();
            }}
            disabled={isInitializing || isLoggingIn}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8"
          >
            <LogIn className="w-4 h-4 mr-2" />
            {isInitializing
              ? "Loading..."
              : isLoggingIn
                ? "Logging in..."
                : "Sign In"}
          </Button>
        </div>
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div
        data-ocid="admin.loading_state"
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        data-ocid="admin.access_denied"
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7 text-destructive" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-3">
            Access Denied
          </h1>
          <p className="text-muted-foreground mb-8">
            Admin access has already been claimed by another account. Only one
            admin is supported. Sign in with the original admin account to
            continue.
          </p>
          <Button
            variant="outline"
            onClick={handleLogout}
            data-ocid="admin.signout_button"
          >
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}
