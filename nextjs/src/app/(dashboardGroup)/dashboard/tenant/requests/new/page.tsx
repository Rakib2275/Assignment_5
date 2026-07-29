"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { createRentalRequest } from "@/service/rentals";

export default function NewRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("propertyId") || "";
  const [form, setForm] = useState({ propertyId, message: "", moveInDate: "", durationMonth: "12", totalAmount: "1200" });
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      await createRentalRequest({
        propertyId: form.propertyId,
        message: form.message,
        moveInDate: form.moveInDate,
        durationMonth: Number(form.durationMonth),
        totalAmount: Number(form.totalAmount),
      });
      toast.success("Rental request submitted");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Submit rental request</CardTitle>
          <CardDescription>Share your plan and move-in date for the property.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={submit}>
            <div className="space-y-2">
              <Label>Property ID</Label>
              <Input value={form.propertyId} onChange={(event) => setForm((value) => ({ ...value, propertyId: event.target.value }))} required />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Input value={form.message} onChange={(event) => setForm((value) => ({ ...value, message: event.target.value }))} required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Move-in date</Label>
                <Input type="date" value={form.moveInDate} onChange={(event) => setForm((value) => ({ ...value, moveInDate: event.target.value }))} required />
              </div>
              <div className="space-y-2">
                <Label>Duration (months)</Label>
                <Input type="number" value={form.durationMonth} onChange={(event) => setForm((value) => ({ ...value, durationMonth: event.target.value }))} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Total amount</Label>
              <Input type="number" value={form.totalAmount} onChange={(event) => setForm((value) => ({ ...value, totalAmount: event.target.value }))} required />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Submitting..." : "Submit request"}</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
