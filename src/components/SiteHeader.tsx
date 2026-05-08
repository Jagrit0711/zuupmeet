import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    const pick = (u: any) =>
      u?.user_metadata?.full_name ||
      u?.user_metadata?.name ||
      u?.email?.split("@")[0] ||
      null;
    supabase.auth.getUser().then(({ data }) => setName(pick(data.user)));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setName(pick(s?.user)));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-border">
      <Link to="/" className="flex items-center gap-2">
        <img src="/images/zuup-logo.png" alt="Zuup Meet" className="h-8 w-8" />
        <span className="text-xl font-bold">
          Zuup <span className="text-primary">Meet</span>
        </span>
      </Link>
      <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <Link to="/schedule" className="hover:text-foreground">Schedule</Link>
        <a href="https://zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup</a>
      </nav>
      <div className="flex items-center gap-4 text-sm">
        {name ? (
          <>
            <span className="text-muted-foreground hidden sm:inline">Hi, {name}</span>
            <Button variant="outline" size="sm" onClick={() => supabase.auth.signOut()}>
              Sign out
            </Button>
          </>
        ) : (
          <Link to="/login">
            <Button size="sm">Sign In</Button>
          </Link>
        )}
      </div>
    </header>
  );
}
