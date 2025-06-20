import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomeTab() {
  return (
    <div className="p-4 animate-fade-in">
      <header className="py-8">
        <h1 className="text-4xl font-headline font-bold text-center text-primary">depop</h1>
      </header>
      <main className="space-y-6">
        <Card className="text-center shadow-sm">
          <CardHeader>
            <CardTitle>Welcome to your shop</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">This is your feed. Start exploring items from sellers you follow.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
