"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const sessionId =
      searchParams.get("session_id") ||
      searchParams.get("sessionId");

    if (!sessionId) {
      setConfirmed(true);
      setLoading(false);
      return;
    }

    const confirmPayment = async () => {
      try {
        const response = await api.post<{
          success?: boolean;
          message?: string;
        }>("/payments/confirm", {
          sessionId,
        });

        setConfirmed(!!response.success);
      } catch (error: any) {
        toast.error(error.message || "Unable to confirm your payment");
        setConfirmed(false);
      } finally {
        setLoading(false);
      }
    };

    confirmPayment();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col items-center gap-4 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-green-600" />
            <h1 className="text-2xl font-bold">
              Confirming payment...
            </h1>
            <p>We are validating your Stripe session.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    // 👇 তোমার আগের UI এখানেই থাকবে (একটুও change করার দরকার নেই)
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* তোমার existing JSX 그대로 রাখো */}
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}