"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Plus, FileText, MessageSquare, Wallet, Eye, Trash2 } from "lucide-react";
import Link from "next/link";
import type { RentalRequest, Payment, Review } from "@/types/index";

export default function TenantDashboard() {
  const { user } = useAuth();
  const [rentalRequests, setRentalRequests] = useState<RentalRequest[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [requestsRes, paymentsRes] = await Promise.all([
        api.get<RentalRequest[]>("/rentals"),
        api.get<Payment[]>("/payments"),
      ]);
      setRentalRequests(requestsRes.data || []);
      setPayments(paymentsRes.data || []);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "APPROVED":
        return "bg-blue-100 text-blue-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      case "ACTIVE":
        return "bg-green-100 text-green-800";
      case "COMPLETED":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <ProtectedRoute requiredRole="TENANT">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Tenant Dashboard</h1>
            <p className="mt-2 text-slate-600">Welcome back, {user?.name}!</p>
          </div>

          {/* Stats */}
          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Requests</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {rentalRequests.length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Pending</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {rentalRequests.filter((r) => r.status === "PENDING").length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-yellow-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Approved</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {rentalRequests.filter((r) => r.status === "APPROVED").length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-green-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Paid</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    ৳{payments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </div>
                <Wallet className="h-8 w-8 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* Rental Requests */}
          <div className="rounded-lg bg-white shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Rental Requests</h2>
              <Link
                href="/properties"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                New Request
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : rentalRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Property
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Move In Date
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rentalRequests.map((request) => (
                      <tr key={request.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-900">
                          {request.property?.title || "N/A"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadgeColor(request.status)}`}>
                            {request.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {new Date(request.moveInDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {request.status === "APPROVED" && (
                            <Link
                              href={`/dashboard/tenant/requests/${request.id}/pay`}
                              className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                              Pay Now
                            </Link>
                          )}
                          {request.status === "ACTIVE" && (
                            <Link
                              href={`/dashboard/tenant/requests/${request.id}/review`}
                              className="text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
                            >
                              <MessageSquare className="h-4 w-4" />
                              Leave Review
                            </Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No rental requests yet</p>
            )}
          </div>

          {/* Payment History */}
          <div className="rounded-lg bg-white shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Payment History</h2>

            {payments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Transaction ID
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Method
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-900 font-mono">
                          {payment.transactionId}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-slate-900">
                          ৳{payment.amount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {payment.method}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadgeColor(payment.status)}`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : "N/A"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No payments yet</p>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
