"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, Home } from "lucide-react";
import Link from "next/link";
import type { Property, RentalRequest } from "@/types/index";

export default function LandlordDashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [propsRes, reqRes] = await Promise.all([
        api.get<Property[]>("/landlord/properties"),
        api.get<RentalRequest[]>("/landlord/requests"),
      ]);
      setProperties(propsRes.data || []);
      setRequests(reqRes.data || []);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) return;
    try {
      await api.delete(`/landlord/properties/${id}`);
      setProperties(properties.filter((p) => p.id !== id));
      toast.success("Property deleted successfully");
    } catch (error) {
      toast.error("Failed to delete property");
    }
  };

  const handleRequestAction = async (id: string, status: "APPROVED" | "REJECTED") => {
    try {
      await api.patch(`/landlord/requests/${id}`, { status });
      setRequests(
        requests.map((r) => (r.id === id ? { ...r, status } : r))
      );
      toast.success(`Request ${status.toLowerCase()}`);
    } catch (error) {
      toast.error("Failed to update request");
    }
  };

  const totalEarnings = requests
    .filter((r) => r.status === "COMPLETED")
    .reduce((sum, r) => sum + (r.property?.price || 0), 0);

  return (
    <ProtectedRoute requiredRole="LANDLORD">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Landlord Dashboard</h1>
            <p className="mt-2 text-slate-600">Welcome back, {user?.name}!</p>
          </div>

          {/* Stats */}
          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Properties</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {properties.length}
                  </p>
                </div>
                <Home className="h-8 w-8 text-blue-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Pending Requests</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {requests.filter((r) => r.status === "PENDING").length}
                  </p>
                </div>
                <Home className="h-8 w-8 text-yellow-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Active Rentals</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {requests.filter((r) => r.status === "ACTIVE").length}
                  </p>
                </div>
                <Home className="h-8 w-8 text-green-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Earnings</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    ৳{totalEarnings.toLocaleString()}
                  </p>
                </div>
                <Home className="h-8 w-8 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* Properties Section */}
          <div className="rounded-lg bg-white shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">My Properties</h2>
              <Link
                href="/dashboard/landlord/properties/new"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Property
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : properties.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Title
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Location
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Price
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((property) => (
                      (() => {
                        const isAvailable = property.status
                          ? property.status === "AVAILABLE"
                          : property.isAvailable === true;

                        return (
                      <tr key={property.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-900 font-medium">
                          {property.title}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {property.location}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-slate-900">
                          ৳{property.price.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isAvailable
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {isAvailable ? "Available" : "Unavailable"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm space-x-2">
                          <Link
                            href={`/dashboard/landlord/properties/${property.id}/edit`}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Edit2 className="h-4 w-4 inline" />
                          </Link>
                          <button
                            onClick={() => handleDelete(property.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4 inline" />
                          </button>
                        </td>
                      </tr>
                        );
                      })()
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No properties yet</p>
            )}
          </div>

          {/* Rental Requests */}
          <div className="rounded-lg bg-white shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Rental Requests</h2>

            {requests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Property
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Tenant
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Move In
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((request) => (
                      <tr key={request.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-900">
                          {request.property?.title}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {request.tenant?.name}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            request.status === "PENDING"
                              ? "bg-yellow-100 text-yellow-800"
                              : request.status === "APPROVED"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {request.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {new Date(request.moveInDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-sm space-x-2">
                          {request.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => handleRequestAction(request.id, "APPROVED")}
                                className="text-green-600 hover:text-green-700 font-medium"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleRequestAction(request.id, "REJECTED")}
                                className="text-red-600 hover:text-red-700 font-medium"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No requests yet</p>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
