"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, ArrowLeft } from "lucide-react";
import type { Property, RentalRequest } from "@/types/index";

export default function PropertyDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, isTenant } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [moveInDate, setMoveInDate] = useState("");
  const [durationMonth, setDurationMonth] = useState("1");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (params.id) {
      fetchProperty();
    }
  }, [params.id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const response = await api.get<Property>(`/properties/${params.id}`);
      setProperty(response.data || null);
    } catch (error) {
      toast.error("Failed to load property");
      router.push("/properties");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isTenant) {
      toast.error("Only tenants can submit rental requests");
      return;
    }

    if (!moveInDate) {
      toast.error("Please select a move-in date");
      return;
    }

    setSubmittingRequest(true);
    try {
      await api.post("/rentals", {
        propertyId: property?.id,
        moveInDate,
        durationMonth: parseInt(durationMonth),
        totalAmount: property!.price * parseInt(durationMonth),
        message,
      });
      toast.success("Rental request submitted!");
      setRequestSent(true);
      setShowRequestForm(false);
      setMoveInDate("");
      fetchProperty();
    } catch (error: any) {
      toast.error(error.message || "Failed to submit request");
    } finally {
      setSubmittingRequest(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-slate-600">Property not found</div>
      </div>
    );
  }

  const isAvailable = property.status
    ? property.status === "AVAILABLE"
    : property.isAvailable === true;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="rounded-2xl bg-white overflow-hidden shadow-sm">
          {/* Image */}
          <div className="relative h-96 w-full bg-slate-200">
            {property.image ? (
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400">
                No Image Available
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-slate-900">
                  {property.title}
                </h1>

                <div className="mt-3 flex items-center gap-2 text-lg text-slate-600">
                  <MapPin className="h-5 w-5" />
                  {property.location}
                </div>

                <div className="mt-6 flex gap-8">
                  {property.bedrooms && (
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-slate-600" />
                      <span className="text-slate-900 font-medium">
                        {property.bedrooms} Bedrooms
                      </span>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-slate-600" />
                      <span className="text-slate-900 font-medium">
                        {property.bathrooms} Bathrooms
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p className="text-5xl font-bold text-blue-600">
                  ৳{property.price.toLocaleString()}
                </p>
                <p className="text-slate-600 mt-2">/month</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="mt-6 flex items-center gap-3">
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${
                isAvailable
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}>
                {isAvailable ? "✓ Available" : "✗ Not Available"}
              </span>
              <span className="text-sm text-slate-600">
                {property.propertyType && `Property Type: ${property.propertyType}`}
              </span>
            </div>

            {/* Description */}
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Description
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Action Button */}
            <div className="mt-8 border-t pt-8">
              {isAuthenticated && isTenant ? (
                <>
                  {!showRequestForm ? (
                    <button
                      onClick={() => setShowRequestForm(true)}
                      disabled={!isAvailable || requestSent}
                      className="w-full rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {requestSent ? "Request Sent" : "Request to Rent"}
                    </button>
                  ) : (
                    <form onSubmit={handleSubmitRequest} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Preferred Move-In Date
                        </label>
                        <input
                          type="date"
                          value={moveInDate}
                          onChange={(e) => setMoveInDate(e.target.value)}
                          required
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Rental Duration (months)
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={durationMonth}
                          onChange={(e) => setDurationMonth(e.target.value)}
                          required
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Message
                        </label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                          rows={3}
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={submittingRequest}
                          className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                          {submittingRequest ? "Submitting..." : "Submit Request"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowRequestForm(false)}
                          className="flex-1 rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </>
              ) : isAuthenticated ? (
                <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-6 text-center">
                  <p className="text-yellow-900">
                    Only tenants can submit rental requests. Please contact the landlord directly.
                  </p>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="block text-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700"
                >
                  Login to Request
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
