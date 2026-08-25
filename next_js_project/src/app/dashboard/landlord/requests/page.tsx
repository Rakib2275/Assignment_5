"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Clock3, Eye, Mail, RefreshCw, Search, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { RentalRequest } from "@/types/index";

type RequestStatus = RentalRequest["status"];
type FilterStatus = "ALL" | RequestStatus;

const statusStyles: Record<RequestStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700 ring-amber-200",
  APPROVED: "bg-blue-50 text-blue-700 ring-blue-200",
  REJECTED: "bg-red-50 text-red-700 ring-red-200",
  ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  COMPLETED: "bg-slate-100 text-slate-700 ring-slate-200",
};

function formatDate(value?: string) {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not provided"
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export default function LandlordRequestsPage() {
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  const [filter, setFilter] = useState<FilterStatus>("ALL");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loadError, setLoadError] = useState(false);

  async function fetchRequests() {
    try {
      setLoading(true);
      setLoadError(false);
      const response = await api.get<RentalRequest[]>("/landlord/requests");
      setRequests(response.data || []);
    } catch {
      toast.error("Could not load rental requests");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRequests();
  }, []);

  async function updateRequest(id: string, status: "APPROVED" | "REJECTED") {
    try {
      setUpdatingId(id);
      await api.patch(`/landlord/requests/${id}`, { status });
      setRequests((current) =>
        current.map((request) =>
          request.id === id ? { ...request, status } : request
        )
      );
      toast.success(`Request ${status.toLowerCase()}`);
    } catch {
      toast.error("Could not update this request");
    } finally {
      setUpdatingId(null);
    }
  }

  const pendingCount = requests.filter((request) => request.status === "PENDING").length;
  const approvedCount = requests.filter((request) => request.status === "APPROVED").length;
  const activeCount = requests.filter((request) => request.status === "ACTIVE").length;
  const normalizedSearch = search.trim().toLowerCase();
  const visibleRequests = requests.filter((request) => {
    const matchesStatus = filter === "ALL" || request.status === filter;
    const matchesSearch = !normalizedSearch || [
      request.property?.title,
      request.tenant?.name,
      request.tenant?.email,
    ].some((value) => value?.toLowerCase().includes(normalizedSearch));
    return matchesStatus && matchesSearch;
  });

  return (
    <ProtectedRoute requiredRole="LANDLORD">
      <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href="/dashboard/landlord" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" /> Back to dashboard
          </Link>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Landlord workspace
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Incoming requests
              </h1>
              <p className="mt-2 max-w-2xl text-slate-600">
                Review tenants who want to rent one of your properties.
              </p>
            </div>
            <button
              type="button"
              onClick={fetchRequests}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Total requests</p>
              <p className="mt-2 text-3xl font-bold text-slate-950">{requests.length}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-sm text-amber-800">Needs review</p>
              <p className="mt-2 text-3xl font-bold text-amber-950">{pendingCount}</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <p className="text-sm text-blue-800">Approved</p>
              <p className="mt-2 text-3xl font-bold text-blue-950">{approvedCount}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-sm text-emerald-800">Active rentals</p>
              <p className="mt-2 text-3xl font-bold text-emerald-950">{activeCount}</p>
            </div>
          </section>

          <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Request inbox</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {visibleRequests.length} {visibleRequests.length === 1 ? "request" : "requests"} shown
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative block">
                  <span className="sr-only">Search requests</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tenant or property" className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64" />
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <select
                  value={filter}
                  onChange={(event) => setFilter(event.target.value as FilterStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="ALL">All statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                  <option value="ACTIVE">Active</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                </label>
              </div>
            </div>

            {loading ? (
              <div className="space-y-4 p-6">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="h-24 animate-pulse rounded-lg bg-slate-100" />
                ))}
              </div>
            ) : loadError ? (
              <div className="px-6 py-16 text-center"><p className="font-semibold text-slate-900">We could not reach your requests.</p><button type="button" onClick={fetchRequests} className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700">Try again</button></div>
            ) : visibleRequests.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                  <Clock3 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">No requests here</h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  New rental requests will appear in this inbox when tenants apply.
                </p>
                <Link href="/dashboard/landlord" className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700">
                  Back to dashboard
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {visibleRequests.map((request) => {
                  const isUpdating = updatingId === request.id;
                  return (
                    <article key={request.id} className="p-5 transition hover:bg-slate-50 sm:p-6">
                      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="truncate text-base font-bold text-slate-950">
                              {request.property?.title || "Property request"}
                            </h3>
                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[request.status]}`}>
                              {request.status}
                            </span>
                          </div>
                          <div className="mt-3 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                            <div className="flex gap-2">
                              <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                              <div>
                              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Applicant</p>
                              <p className="mt-1 font-medium text-slate-800">{request.tenant?.name || "Unknown tenant"}</p>
                              <p className="truncate text-slate-500">{request.tenant?.email || "No email"}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Move-in date</p>
                              <p className="mt-1 font-medium text-slate-800">{formatDate(request.moveInDate)}</p>
                              <p className="text-slate-500">Applied {formatDate(request.createdAt)}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Monthly rent</p>
                              <p className="mt-1 font-medium text-slate-800">৳{(request.property?.price || 0).toLocaleString()}</p>
                              <p className="truncate text-slate-500">{request.property?.location || "Location unavailable"}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 pt-4 lg:border-0 lg:pt-0">
                          {request.tenant?.email && (
                            <a href={`mailto:${request.tenant.email}`} aria-label={`Email ${request.tenant.name}`} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition hover:border-blue-300 hover:text-blue-700">
                              <Mail className="h-4 w-4" />
                            </a>
                          )}
                          {request.property?.id && (
                            <Link
                              href={`/properties/${request.property.id}`}
                              aria-label={`View ${request.property.title}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                          )}
                          {request.status === "PENDING" && (
                            <>
                              <button
                                type="button"
                                onClick={() => updateRequest(request.id, "REJECTED")}
                                disabled={isUpdating}
                                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <X className="h-4 w-4" />
                                Reject
                              </button>
                              <button
                                type="button"
                                onClick={() => updateRequest(request.id, "APPROVED")}
                                disabled={isUpdating}
                                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Check className="h-4 w-4" />
                                Approve
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}
