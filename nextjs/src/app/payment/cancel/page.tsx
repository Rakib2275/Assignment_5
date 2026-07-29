import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentCancelPage() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center px-6 py-10">
      <Card className="w-full text-center">
        <CardHeader>
          <CardTitle>Payment cancelled</CardTitle>
          <CardDescription>Your payment was not completed, but your rental request remains available.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">You can retry the payment from your dashboard when you are ready.</p>
          <div className="flex justify-center gap-3">
            <Button asChild><Link href="/dashboard">Return to dashboard</Link></Button>
            <Button asChild variant="outline"><Link href="/properties">Explore properties</Link></Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
