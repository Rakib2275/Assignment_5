import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAdminProperties, getAdminRentals, getAdminUsers } from "@/service/admin";

export default async function AdminDashboardPage() {
  const [usersResponse, propertiesResponse, rentalsResponse] = await Promise.all([
    getAdminUsers(),
    getAdminProperties(),
    getAdminRentals(),
  ]);

  const users = usersResponse.data || [];
  const properties = propertiesResponse.data || [];
  const rentals = rentalsResponse.data || [];

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 space-y-6">
      <section className="rounded-3xl bg-slate-900 p-8 text-white">
        <h1 className="text-3xl font-semibold">Admin overview</h1>
        <p className="mt-2 text-slate-300">Moderate platform activity, review listings, and monitor tenant requests.</p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Total users</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{users.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Properties</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{properties.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>Rental requests</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{rentals.length}</CardContent></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Users</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {users.map((user: any) => (
              <div key={user.id} className="flex items-center justify-between rounded-xl border p-3">
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <Badge>{user.role}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent rentals</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {rentals.map((rental: any) => (
              <div key={rental.id} className="rounded-xl border p-3 text-sm">
                <p className="font-medium">{rental.property?.title || "Property"}</p>
                <p className="text-muted-foreground">{rental.status}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
