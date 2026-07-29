import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getCategories, getProperties } from "@/service/properties";

export default async function PropertiesPage() {
  const [propertiesResponse, categoriesResponse] = await Promise.all([
    getProperties({ limit: 12, page: 1 }),
    getCategories(),
  ]);

  const properties = propertiesResponse.data || [];
  const categories = categoriesResponse.data || [];

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">Browse properties</h1>
        <p className="text-sm text-muted-foreground">Filter by location, budget, and category to find the right place.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4 rounded-2xl border bg-card p-4">
          <div>
            <h2 className="font-medium">Categories</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.map((category: any) => (
                <Badge key={category.id} variant="outline">{category.name}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-medium">Popular filters</h2>
            <p className="mt-2 text-sm text-muted-foreground">Use the search bar in the app shell to refine the list quickly.</p>
          </div>
        </aside>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property: any) => (
            <Card key={property.id} className="overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-slate-200 to-slate-300" />
              <CardHeader>
                <CardTitle>{property.title}</CardTitle>
                <CardDescription>{property.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{property.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">${property.price}/mo</span>
                  <Badge>{property.category?.name || "Available"}</Badge>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/properties/${property.id}`}>View details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
