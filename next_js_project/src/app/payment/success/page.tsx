"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const sessionId = searchParams.get("session_id") || searchParams.get("sessionId");

    if (!sessionId) {
      setConfirmed(true);
      setLoading(false);
      return;
    }

    const confirmPayment = async () => {
      try {
        const response = await api.post<{ success?: boolean; message?: string }>("/payments/confirm", {
          sessionId,
        });

        if (response.success) {
          setConfirmed(true);
        } else {
          setConfirmed(false);
        }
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
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-green-600" />
            <h1 className="text-2xl font-bold text-slate-900">Confirming payment...</h1>
            <p className="text-slate-600">We are validating your Stripe session.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl bg-white shadow-sm p-8 text-center ring-1 ring-slate-200">
          <div className="flex justify-center mb-6">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            {confirmed ? "Payment Successful! 🎉" : "Payment Confirmation Needed"}
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            {confirmed
              ? "Your payment has been processed successfully. Your rental request is now active."
              : "The payment session was returned, but we could not fully verify it yet. Please try again from your dashboard."}
          </p>

          <div className={`rounded-lg border p-6 mb-8 text-left ${confirmed ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}`}>
            <h2 className={`font-bold mb-3 ${confirmed ? "text-green-900" : "text-amber-900"}`}>
              {confirmed ? "What's Next?" : "Please Note"}
            </h2>
            <ul className={`space-y-2 list-disc list-inside ${confirmed ? "text-green-800" : "text-amber-800"}`}>
              <li>{confirmed ? "Your rental is now active" : "The payment may still be processing"}</li>
              <li>{confirmed ? "You can move in on your scheduled date" : "Check your dashboard for status updates"}</li>
              <li>{confirmed ? "Check your email for confirmation" : "Retry using the payment page if needed"}</li>
            </ul>
          </div>

          <div className="flex gap-3 justify-center">
            <Link
              href="/dashboard/tenant"
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Back to Dashboard
            </Link>
            <Link
              href="/properties"
              className="rounded-lg border border-slate-200 px-8 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Browse More Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
