import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Calendar, Video, Mic, Users, Copy, Trash2 } from "lucide-react";

export const Route = createFileRoute("/schedule")({
  component: SchedulePage,
  head: () => ({
    meta: [
      { title: "Schedule a meeting — Zuup Meet" },
      { name: "description", content: "Schedule meetings, webinars and conferences on Zuup Meet." },
    ],
  }),
});

type Meeting = {
  id: string;
  code: string;
  title: string;
  type: "meeting" | "webinar" | "conference";
  scheduled_at: string | null;
  duration_minutes: number;
  host_name: string | null;
  description: string | null;
  host_id: string;
};

const randomCode = () =>
  Math.random().toString(36).slice(2, 6) + "-" + Math.random().toString(36).slice(2, 6);

function SchedulePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<Meeting[]>([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<Meeting["type"]>("meeting");
  const [when, setWhen] = useState("");
  const [duration, setDuration] = useState(60);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) navigate({ to: "/login" });
      else setUser(data.user);
    });
  }, [navigate]);

  const load = async () => {
    const { data, error } = await supabase
      .from("meeting")
      .select("*")
      .order("scheduled_at", { ascending: true });
    if (!error && data) setItems(data as Meeting[]);
  };
  useEffect(() => {
    if (user) load();
  }, [user]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const hostName =
      user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0];
    const { error } = await supabase.from("meeting").insert({
      code: randomCode(),
      title,
      type,
      scheduled_at: when ? new Date(when).toISOString() : null,
      duration_minutes: duration,
      description,
      host_id: user.id,
      host_name: hostName,
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Scheduled!");
    setTitle("");
    setWhen("");
    setDescription("");
    load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("meeting").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setItems((prev) => prev.filter((m) => m.id !== id));
  };

  const copyLink = (code: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/meet/${code}`);
    toast.success("Link copied");
  };

  const typeIcon = (t: Meeting["type"]) =>
    t === "webinar" ? Mic : t === "conference" ? Users : Video;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">Schedule</h1>
          <p className="text-muted-foreground mt-2">
            Plan meetings, webinars and conferences ahead of time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={create} className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> New event
            </h2>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Weekly sync" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["meeting", "webinar", "conference"] as const).map((t) => {
                const Icon = typeIcon(t);
                return (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-xs capitalize transition ${
                      type === t
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {t}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="when">When</Label>
                <Input id="when" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dur">Duration (min)</Label>
                <Input id="dur" type="number" min={15} step={15} value={duration} onChange={(e) => setDuration(parseInt(e.target.value || "60"))} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Agenda, notes..." />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Scheduling..." : "Schedule event"}
            </Button>
          </form>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold">Upcoming</h2>
            {items.length === 0 && (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                Nothing scheduled yet.
              </div>
            )}
            {items.map((m) => {
              const Icon = typeIcon(m.type);
              const date = m.scheduled_at ? new Date(m.scheduled_at) : null;
              const isPast = date ? date.getTime() < Date.now() - m.duration_minutes * 60_000 : false;
              const canStart = !date || (date.getTime() - Date.now() < 15 * 60_000 && !isPast);
              return (
                <div key={m.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground capitalize">
                        <Icon className="h-3.5 w-3.5 text-primary" /> {m.type}
                      </div>
                      <h3 className="font-semibold truncate mt-1">{m.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {date ? date.toLocaleString() : "Anytime"} · {m.duration_minutes} min · by {m.host_name ?? "Host"}
                      </p>
                      {m.description && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{m.description}</p>
                      )}
                      <p className="text-xs font-mono text-primary mt-2">{m.code}</p>
                    </div>
                    {user?.id === m.host_id && (
                      <button onClick={() => remove(m.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      disabled={!canStart}
                      onClick={() => navigate({ to: "/meet/$room", params: { room: m.code } })}
                    >
                      {isPast ? "Ended" : canStart ? "Join" : "Starts later"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => copyLink(m.code)}>
                      <Copy className="h-3.5 w-3.5 mr-1" /> Link
                    </Button>
                  </div>
                </div>
              );
            })}
            <Link to="/" className="block text-center text-xs text-muted-foreground hover:text-foreground pt-2">
              ← Back home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
