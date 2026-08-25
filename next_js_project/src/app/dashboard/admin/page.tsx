"use client";

import { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Users, Home, FileText, Ban } from "lucide-react";
import Link from "next/link";
import type { User, Property, RentalRequest } from "@/types/index";

export default function AdminDashboard() {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [allRequests, setAllRequests] = useState<RentalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchData() {
    try {
      setLoading(true);
      const results = await Promise.allSettled([
        api.get<User[]>("/admin/users"),
        api.get<Property[]>("/admin/properties"),
        api.get<RentalRequest[]>("/admin/rentals"),
      ]);

      const [usersResult, propertiesResult, requestsResult] = results;
      if (usersResult.status === "fulfilled") setAllUsers(usersResult.value.data || []);
      if (propertiesResult.status === "fulfilled") {
        setAllProperties(propertiesResult.value.data || []);
      }
      if (requestsResult.status === "fulfilled") {
        setAllRequests(requestsResult.value.data || []);
      }

      if (results.some((result) => result.status === "rejected")) {
        toast.error("Some admin data could not be loaded");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleBan = async (userId: string, isBlocked: boolean) => {
    try {
      await api.patch(`/admin/users/${userId}`, {
        isBlocked: !isBlocked,
      });
      setAllUsers(
        allUsers.map((u) => (u.id === userId ? { ...u, isBlocked: !isBlocked } : u))
      );
      toast.success(isBlocked ? "User unbanned" : "User banned");
    } catch {
      toast.error("Failed to update user status");
    }
  };

  const filteredUsers = allUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tenantCount = allUsers.filter((u) => u.role === "TENANT").length;
  const landlordCount = allUsers.filter((u) => u.role === "LANDLORD").length;
  const pendingRequests = allRequests.filter((r) => r.status === "PENDING").length;

  return (
    <ProtectedRoute requiredRole="ADMIN">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="mt-2 text-slate-600">Platform management and moderation</p>
          </div>

          {/* Stats */}
          <div className="grid gap-6 md:grid-cols-5 mb-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Users</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {allUsers.length}
                  </p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Tenants</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {tenantCount}
                  </p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Landlords</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {landlordCount}
                  </p>
                </div>
                <Home className="h-8 w-8 text-purple-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Properties</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {allProperties.length}
                  </p>
                </div>
                <Home className="h-8 w-8 text-indigo-600" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Pending Requests</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {pendingRequests}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Properties Management */}
          <div className="rounded-lg bg-white shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Properties</h2>
              <Link
                href="/properties"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Browse properties
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-8">Loading properties...</div>
            ) : allProperties.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Property
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Location
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Price
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProperties.map((property) => (
                      <tr key={property.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm font-medium text-slate-900">
                          <Link href={`/properties/${property.id}`} className="hover:text-blue-600">
                            {property.title}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {property.location}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {property.propertyType}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          ৳{property.price.toLocaleString()}/mo
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            property.isAvailable
                              ? "bg-green-100 text-green-800"
                              : "bg-slate-100 text-slate-700"
                          }`}>
                            {property.isAvailable ? "Available" : "Unavailable"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No properties found</p>
            )}
          </div>

          {/* Users Management */}
          <div className="rounded-lg bg-white shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">User Management</h2>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-lg border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
              />
            </div>

            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : filteredUsers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                        Role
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
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-900 font-medium">
                          {u.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600">
                          {u.email}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className="rounded-full px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-800">
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            u.isBlocked
                              ? "bg-red-100 text-red-800"
                              : "bg-green-100 text-green-800"
                          }`}>
                            {u.isBlocked ? "Banned" : "Active"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <button
                            onClick={() => handleToggleBan(u.id, u.isBlocked || false)}
                            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${
                              u.isBlocked
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : "bg-red-100 text-red-700 hover:bg-red-200"
                            }`}
                          >
                            <Ban className="h-4 w-4" />
                            {u.isBlocked ? "Unban" : "Ban"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No users found</p>
            )}
          </div>

          {/* Recent Rental Requests */}
          <div className="rounded-lg bg-white shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Rental Requests</h2>

            {allRequests.length > 0 ? (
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
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allRequests.slice(0, 10).map((request) => (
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
                          {new Date(request.createdAt || "").toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-slate-600 py-8">No requests</p>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
