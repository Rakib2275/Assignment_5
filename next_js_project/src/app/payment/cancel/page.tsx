"use client";

import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl bg-white shadow-sm p-8 text-center">
          <div className="flex justify-center mb-6">
            <XCircle className="h-16 w-16 text-red-600" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Payment Cancelled
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            Your payment was cancelled or could not be completed. Your rental request is still pending.
          </p>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold text-yellow-900 mb-3">What Happened?</h2>
            <ul className="text-yellow-800 space-y-2 list-disc list-inside">
              <li>You cancelled the payment on the payment gateway</li>
              <li>Your session timed out</li>
              <li>There was a payment processing error</li>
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
              Browse Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
