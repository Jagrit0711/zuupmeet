import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { Sparkles, Video, KeyRound, Link as LinkIcon, Calendar, Mic, Users, Shield, Globe, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Zuup Meet — Instant video meetings" },
      {
        name: "description",
        content:
          "Zuup Meet is free, browser-based video conferencing. Start or join a meeting in seconds — no downloads, no setup.",
      },
    ],
  }),
});

function randomCode() {
  return Math.random().toString(36).slice(2, 6) + "-" + Math.random().toString(36).slice(2, 6);
}

function Home() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setAuthed(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  const startMeeting = () => {
    if (!authed) return navigate({ to: "/login" });
    navigate({ to: "/meet/$room", params: { room: randomCode() } });
  };

  const joinMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    if (!authed) return navigate({ to: "/login" });
    navigate({ to: "/meet/$room", params: { room: code.trim() } });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="px-6 py-20 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground mb-10">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> A Zuup Initiative
        </div>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05]">
          Meet. <span className="text-primary">Talk.</span>
          <br />
          <span className="text-muted-foreground">Right here.</span>
        </h1>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
          Zuup Meet is free, browser-based video conferencing powered by Jitsi. Start
          or join a meeting in seconds — no downloads, no installs, zero setup.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button size="lg" onClick={startMeeting} className="gap-2">
            <Video className="h-4 w-4" /> Start a meeting
          </Button>
          <form onSubmit={joinMeeting} className="flex gap-2">
            <Input
              placeholder="Enter meeting code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-56"
            />
            <Button type="submit" variant="outline" className="gap-2">
              <KeyRound className="h-4 w-4" /> Join
            </Button>
          </form>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Setup in seconds · Open source · Powered by Jitsi
        </p>

        <div className="mt-20 grid sm:grid-cols-3 gap-4 text-left">
          {[
            { icon: Video, title: "HD video & audio", desc: "Crystal clear calls in your browser." },
            { icon: LinkIcon, title: "Shareable links", desc: "Send a link, anyone can join instantly." },
            { icon: Sparkles, title: "Zero setup", desc: "No downloads. No accounts for guests." },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-5">
              <f.icon className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>

        <section className="mt-28 text-left">
          <h2 className="text-3xl font-bold text-center">More than just meetings</h2>
          <p className="text-center text-muted-foreground mt-2">Host any kind of session, on your schedule.</p>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {[
              { icon: Video, title: "1:1 & Team meetings", desc: "Quick syncs and standups with your team." },
              { icon: Mic, title: "Webinars", desc: "Broadcast to a live audience with Q&A." },
              { icon: Users, title: "Conferences", desc: "Multi-track events with hundreds of attendees." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6">
                <f.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 rounded-3xl border border-border bg-gradient-to-br from-card to-background p-10 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <Calendar className="h-8 w-8 text-primary mb-3" />
              <h2 className="text-3xl font-bold">Schedule ahead</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                Plan your meetings, webinars and conferences. Everyone gets the same link.
              </p>
            </div>
            <Link to="/schedule">
              <Button size="lg" className="gap-2"><Calendar className="h-4 w-4" /> Open Scheduler</Button>
            </Link>
          </div>
        </section>

        <section className="mt-28 grid sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: Shield, title: "Private by default", desc: "End-to-end encrypted media powered by Jitsi." },
            { icon: Globe, title: "Works anywhere", desc: "Browser-based — desktop, mobile, anywhere." },
            { icon: Zap, title: "Lightning fast", desc: "Join in under 3 seconds. No installs." },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card/50 p-6">
              <f.icon className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-28 text-center">
          <h2 className="text-3xl font-bold">Part of the Zuup ecosystem</h2>
          <p className="text-muted-foreground mt-2">One identity across all Zuup products.</p>
          <div className="mt-8 grid sm:grid-cols-3 gap-4 text-left">
            {[
              { name: "Zuup", desc: "The Zuup platform.", href: "https://zuup.dev" },
              { name: "Zuup Code", desc: "Code together, anywhere.", href: "https://code.zuup.dev" },
              { name: "Zuup Meet", desc: "You're here.", href: "/" },
            ].map((p) => (
              <a key={p.name} href={p.href} className="rounded-xl border border-border bg-card p-5 hover:border-primary transition">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
