"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import { toast } from "sonner";
import Link from "next/link";
import { Star } from "lucide-react";
import type { RentalRequest } from "@/types/index";

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const [request, setRequest] = useState<RentalRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetchRequest();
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!comment.trim()) {
      toast.error("Please write a comment");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/reviews", {
        propertyId: request?.propertyId,
        rating,
        comment,
      });
      toast.success("Review submitted successfully!");
      router.push("/dashboard/tenant");
    } catch (error: any) {
      toast.error(error.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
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
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Leave a Review
            </h1>
            <p className="text-slate-600 mb-8">
              Share your experience with {request.property?.title}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Property Info */}
              <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                <h2 className="font-bold text-slate-900 mb-2">
                  {request.property?.title}
                </h2>
                <p className="text-sm text-slate-600">
                  {request.property?.location}
                </p>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  How would you rate this property? *
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      onMouseEnter={() => setHoverRating(value)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className="h-10 w-10"
                        fill={
                          value <= (hoverRating || rating)
                            ? "currentColor"
                            : "none"
                        }
                        color={
                          value <= (hoverRating || rating)
                            ? "#fbbf24"
                            : "#d1d5db"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Review *
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={6}
                  placeholder="Share your experience living in this property. What did you like? What could be improved?"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 resize-none"
                />
                <p className="mt-2 text-xs text-slate-500">
                  {comment.length}/500 characters
                </p>
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
                <Link
                  href="/dashboard/tenant"
                  className="flex-1 text-center rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Skip
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
