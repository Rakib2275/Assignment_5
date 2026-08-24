"use client";

import { useAuth } from "@/contexts/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      const next = pathname && pathname !== "/auth/login"
        ? `?next=${encodeURIComponent(pathname)}`
        : "";
      router.replace(`/auth/login${next}`);
    }

    if (!loading && isAuthenticated && requiredRole && user?.role !== requiredRole) {
      router.push("/");
    }
  }, [isAuthenticated, loading, user, requiredRole, pathname, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (requiredRole && user?.role !== requiredRole) return null;

  return <>{children}</>;
}
