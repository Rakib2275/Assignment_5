"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl bg-white shadow-sm p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Payment Successful! 🎉
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            Your payment has been processed successfully. Your rental request is now active.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold text-green-900 mb-3">What's Next?</h2>
            <ul className="text-green-800 space-y-2 list-disc list-inside">
              <li>Your rental is now active</li>
              <li>You can move in on your scheduled date</li>
              <li>Check your email for confirmation and instructions</li>
              <li>Contact the landlord if you have any questions</li>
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
