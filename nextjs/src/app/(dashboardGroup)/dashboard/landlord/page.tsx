import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getMyRentalRequests } from "@/service/rentals";
import { getMe } from "@/service/getMe";

export default async function LandlordDashboardPage() {
  const [profile, rentalsResponse] = await Promise.all([getMe(), getMyRentalRequests()]);
  const rentals = rentalsResponse.data || [];
  const profileName = profile?.data?.profile?.name || "Landlord";

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 space-y-6">
      <section className="rounded-3xl bg-emerald-700 p-8 text-white">
        <h1 className="text-3xl font-semibold">Landlord workspace, {profileName}</h1>
        <p className="mt-2 text-emerald-50">Review incoming rental requests and keep your property listings current.</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Incoming requests</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{rentals.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Portfolio</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">Ready</CardContent></Card>
        <Card><CardHeader><CardTitle>Quick action</CardTitle></CardHeader><CardContent><Button asChild size="sm"><Link href="/dashboard/landlord/properties/new">Add property</Link></Button></CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incoming requests</CardTitle>
          <CardDescription>Approve or reject applications and keep the flow moving.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {rentals.map((rental: any) => (
            <div key={rental.id} className="flex items-center justify-between rounded-xl border p-3">
              <div>
                <p className="font-medium">{rental.property?.title || "Property"}</p>
                <p className="text-sm text-muted-foreground">{rental.message}</p>
              </div>
              <Badge>{rental.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
