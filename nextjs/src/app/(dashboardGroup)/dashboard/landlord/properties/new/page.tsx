"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { createProperty } from "@/service/properties";

export default function NewPropertyPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", location: "", price: "1200", bedrooms: "2", bathrooms: "2", image: "", amenities: "", categoryId: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      await createProperty({
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        amenities: form.amenities.split(",").map((item) => item.trim()).filter(Boolean),
      });
      toast.success("Property created");
      router.push("/dashboard/landlord");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Create property</CardTitle>
          <CardDescription>List a new rental property for tenants to discover.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={submit}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={(event) => setForm((value) => ({ ...value, title: event.target.value }))} required /></div>
              <div className="space-y-2"><Label>Location</Label><Input value={form.location} onChange={(event) => setForm((value) => ({ ...value, location: event.target.value }))} required /></div>
            </div>
            <div className="space-y-2"><Label>Description</Label><Input value={form.description} onChange={(event) => setForm((value) => ({ ...value, description: event.target.value }))} required /></div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2"><Label>Price</Label><Input type="number" value={form.price} onChange={(event) => setForm((value) => ({ ...value, price: event.target.value }))} required /></div>
              <div className="space-y-2"><Label>Bedrooms</Label><Input type="number" value={form.bedrooms} onChange={(event) => setForm((value) => ({ ...value, bedrooms: event.target.value }))} required /></div>
              <div className="space-y-2"><Label>Bathrooms</Label><Input type="number" value={form.bathrooms} onChange={(event) => setForm((value) => ({ ...value, bathrooms: event.target.value }))} required /></div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Image URL</Label><Input value={form.image} onChange={(event) => setForm((value) => ({ ...value, image: event.target.value }))} /></div>
              <div className="space-y-2"><Label>Category ID</Label><Input value={form.categoryId} onChange={(event) => setForm((value) => ({ ...value, categoryId: event.target.value }))} required /></div>
            </div>
            <div className="space-y-2"><Label>Amenities (comma separated)</Label><Input value={form.amenities} onChange={(event) => setForm((value) => ({ ...value, amenities: event.target.value }))} /></div>
            <Button type="submit" disabled={loading}>{loading ? "Creating..." : "Create property"}</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
