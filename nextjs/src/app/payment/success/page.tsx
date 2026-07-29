import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentSuccessPage() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center px-6 py-10">
      <Card className="w-full text-center">
        <CardHeader>
          <CardTitle>Payment successful</CardTitle>
          <CardDescription>Your booking is now confirmed and ready to proceed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">You can now return to your dashboard or browse more properties.</p>
          <div className="flex justify-center gap-3">
            <Button asChild><Link href="/dashboard">Go to dashboard</Link></Button>
            <Button asChild variant="outline"><Link href="/properties">Browse more</Link></Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
