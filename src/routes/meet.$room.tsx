import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, ArrowLeft } from "lucide-react";

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

export const Route = createFileRoute("/meet/$room")({
  component: MeetRoom,
  head: ({ params }) => ({
    meta: [{ title: `${params.room} — Zuup Meet` }],
  }),
});

function MeetRoom() {
  const { room } = Route.useParams();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [displayName, setDisplayName] = useState<string>("Guest");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        navigate({ to: "/login" });
        return;
      }
      const u: any = data.user;
      setDisplayName(
        u.user_metadata?.full_name || u.user_metadata?.name || u.email?.split("@")[0] || "User",
      );
      setReady(true);
    });
  }, [navigate]);

  useEffect(() => {
    if (!ready) return;
    const load = () =>
      new Promise<void>((res) => {
        if (window.JitsiMeetExternalAPI) return res();
        const s = document.createElement("script");
        s.src = "https://meet.jit.si/external_api.js";
        s.async = true;
        s.onload = () => res();
        document.body.appendChild(s);
      });
    let cancelled = false;
    load().then(() => {
      if (cancelled || !containerRef.current) return;
      apiRef.current = new window.JitsiMeetExternalAPI("meet.jit.si", {
        roomName: `zuup-${room}`,
        parentNode: containerRef.current,
        width: "100%",
        height: "100%",
        userInfo: { displayName },
        configOverwrite: {
          prejoinPageEnabled: false,
          disableDeepLinking: true,
          startWithAudioMuted: false,
          startWithVideoMuted: false,
          enableLobbyChat: false,
          requireDisplayName: false,
        },
        interfaceConfigOverwrite: {
          MOBILE_APP_PROMO: false,
          SHOW_JITSI_WATERMARK: false,
          SHOW_BRAND_WATERMARK: false,
          DEFAULT_REMOTE_DISPLAY_NAME: "Guest",
        },
      });
      apiRef.current.addListener("readyToClose", () => navigate({ to: "/" }));
    });
    return () => {
      cancelled = true;
      apiRef.current?.dispose?.();
    };
  }, [ready, room, displayName, navigate]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Meeting link copied");
  };

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border">
        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Leave
        </Link>
        <div className="text-sm">
          <span className="text-muted-foreground">Code:</span>{" "}
          <span className="font-mono font-semibold text-primary">{room}</span>
        </div>
        <Button size="sm" variant="outline" onClick={copyLink} className="gap-2">
          <Copy className="h-4 w-4" /> Copy link
        </Button>
      </header>
      <div ref={containerRef} className="flex-1 w-full" />
    </div>
  );
}
