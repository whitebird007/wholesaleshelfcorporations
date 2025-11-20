import { useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

/**
 * Hook to protect admin routes - redirects non-admin users to home page
 */
export function useAdminGuard() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading } = trpc.auth.me.useQuery();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      toast.error("Access denied. Admin privileges required.");
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  return { user, isLoading, isAdmin: user?.role === "admin" };
}
