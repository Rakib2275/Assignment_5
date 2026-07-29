import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPropertyById } from "@/service/properties";

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await getPropertyById(id);
  const property = response.data;

  if (!property) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="h-80 rounded-3xl bg-gradient-to-br from-slate-200 to-slate-300" />
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{property.category?.name || "Available"}</Badge>
              <Badge variant="outline">{property.location}</Badge>
            </div>
            <h1 className="text-3xl font-semibold">{property.title}</h1>
            <p className="text-muted-foreground">{property.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader><CardTitle className="text-sm">Bedrooms</CardTitle></CardHeader>
              <CardContent>{property.bedrooms}</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-sm">Bathrooms</CardTitle></CardHeader>
              <CardContent>{property.bathrooms}</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-sm">Price</CardTitle></CardHeader>
              <CardContent>${property.price}/mo</CardContent>
            </Card>
          </div>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Request to rent</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Submit a rental request and wait for the landlord approval. Once approved you can continue to payment.</p>
            <Button asChild className="w-full"><Link href={`/dashboard/tenant/requests/new?propertyId=${property.id}`}>Continue to request form</Link></Button>
            <Button asChild variant="outline" className="w-full"><Link href="/auth/register">Create account</Link></Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
