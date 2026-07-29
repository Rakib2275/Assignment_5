import Link from "next/link";
import { Suspense } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getMyRentalRequests } from "@/service/rentals";
import { getMyPayments } from "@/service/payments";
import { getMe } from "@/service/getMe";

async function TenantOverview() {
  const [profile, rentalsResponse, paymentsResponse] = await Promise.all([getMe(), getMyRentalRequests(), getMyPayments()]);
  const rentals = rentalsResponse.data || [];
  const payments = paymentsResponse.data || [];
  const profileName = profile?.data?.profile?.name || "Tenant";

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-slate-900 p-8 text-white">
        <h1 className="text-3xl font-semibold">Welcome back, {profileName}</h1>
        <p className="mt-2 text-slate-300">Track your rental requests, keep an eye on payments, and continue your journey once a landlord approves your request.</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Active requests</CardTitle></CardHeader>
          <CardContent className="text-3xl font-semibold">{rentals.length}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Payments</CardTitle></CardHeader>
          <CardContent className="text-3xl font-semibold">{payments.length}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Next action</CardTitle></CardHeader>
          <CardContent><Button asChild size="sm"><Link href="/properties">Browse more homes</Link></Button></CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent requests</CardTitle>
            <CardDescription>Rental request status updates from landlords.</CardDescription>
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

        <Card>
          <CardHeader>
            <CardTitle>Payments</CardTitle>
            <CardDescription>Keep track of completed submissions and payment receipts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {payments.map((payment: any) => (
              <div key={payment.id} className="rounded-xl border p-3 text-sm">
                <p className="font-medium">${payment.amount}</p>
                <p className="text-muted-foreground">{payment.status}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10">
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading dashboard...</div>}>
        <TenantOverview />
      </Suspense>
    </main>
  );
}
