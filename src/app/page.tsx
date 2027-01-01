import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
      <ThemeToggle />

      <h1 className="text-5xl font-bold tracking-tight">
        Anup Dhakal
      </h1>

      <p className="text-lg text-muted-foreground">
        Backend Developer & Computer Engineer
      </p>

      <Button>View Projects</Button>
    </main>
  );
}