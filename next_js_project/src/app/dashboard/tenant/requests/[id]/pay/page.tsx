"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Link from "next/link";
import type { RentalRequest } from "@/types/index";

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [request, setRequest] = useState<RentalRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"STRIPE" | "SSLCOMMERZ">("STRIPE");

  useEffect(() => {
    if (params.id) {
      fetchRequest();
    }
  }, [params.id]);

  const fetchRequest = async () => {
    try {
      setLoading(true);
      const response = await api.get<RentalRequest>(`/rentals/${params.id}`);
      if (response.data) {
        setRequest(response.data);
      } else {
        toast.error("Request not found");
        router.push("/dashboard/tenant");
      }
    } catch (error) {
      toast.error("Failed to load request");
      router.push("/dashboard/tenant");
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!request) return;

    setProcessing(true);
    try {
      const response = await api.post<{ sessionUrl?: string; redirectUrl?: string }>("/payments/create", {
        rentalRequestId: request.id,
        amount: request.property?.price || 0,
        method: paymentMethod,
      });

      // Redirect to payment gateway
      if (paymentMethod === "STRIPE" && response.data?.sessionUrl) {
        window.location.href = response.data.sessionUrl;
      } else if (paymentMethod === "SSLCOMMERZ" && response.data?.redirectUrl) {
        window.location.href = response.data.redirectUrl;
      } else {
        toast.error("Payment gateway URL not available");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to initiate payment");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-slate-600">Request not found</p>
          <Link href="/dashboard/tenant" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute requiredRole="TENANT">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-2xl bg-white shadow-sm p-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">
              Complete Payment
            </h1>

            {/* Order Summary */}
            <div className="mb-8 rounded-lg bg-slate-50 p-6 border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Order Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Property:</span>
                  <span className="font-medium text-slate-900">
                    {request.property?.title}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-600">Location:</span>
                  <span className="font-medium text-slate-900">
                    {request.property?.location}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-600">Monthly Rent:</span>
                  <span className="font-medium text-slate-900">
                    ৳{request.property?.price?.toLocaleString() || 0}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Move-In Date:</span>
                  <span className="font-medium text-slate-900">
                    {new Date(request.moveInDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="border-t border-slate-200 my-4" />

                <div className="flex justify-between text-lg">
                  <span className="font-bold text-slate-900">Total Amount:</span>
                  <span className="font-bold text-blue-600">
                    ৳{request.property?.price?.toLocaleString() || 0}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <form onSubmit={handlePayment} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Select Payment Method
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="STRIPE"
                      checked={paymentMethod === "STRIPE"}
                      onChange={(e) => setPaymentMethod(e.target.value as "STRIPE")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3">
                      <span className="block font-medium text-slate-900">Stripe</span>
                      <span className="text-sm text-slate-600">
                        Pay securely with credit/debit card
                      </span>
                    </span>
                  </label>

                  <label className="flex items-center p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="SSLCOMMERZ"
                      checked={paymentMethod === "SSLCOMMERZ"}
                      onChange={(e) => setPaymentMethod(e.target.value as "SSLCOMMERZ")}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3">
                      <span className="block font-medium text-slate-900">
                        SSLCommerz
                      </span>
                      <span className="text-sm text-slate-600">
                        Pay using bKash, Nagad, or bank transfer
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={processing}
                  className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {processing ? "Processing..." : "Proceed to Payment"}
                </button>
                <Link
                  href="/dashboard/tenant"
                  className="flex-1 text-center rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </Link>
              </div>
            </form>

            <p className="mt-6 text-center text-xs text-slate-600">
              Your payment information is secure and encrypted.
            </p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
