import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Start a new meeting or join an existing one.</p>
      </div>
      <Separator className="mb-8" />
      <DashboardClient />
    </div>
  );
}
