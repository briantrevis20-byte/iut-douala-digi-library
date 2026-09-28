import { Link } from "@tanstack/react-router";
import { Bell, CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import { useMarkNotificationsRead, useNotifications } from "@/hooks/use-library";
import { useDemoMode } from "@/hooks/use-data";

export function NotificationBell({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const q = useNotifications(userId);
  const mark = useMarkNotificationsRead();
  const demo = useDemoMode();
  const unread = q.data?.filter((n) => !n.read).length ?? 0;
  const toggle = () => { const next = !open; setOpen(next); if (!next && unread) mark.mutate(userId); };
  return (
    <div className="relative">
      <button aria-label={`Notifications (${unread} non lues)`} onClick={toggle} className="relative flex h-9 w-9 items-center justify-center rounded-[5px] hover:bg-primary-foreground/10">
        <Bell size={18} />
        {unread > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">{unread}</span>}
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-[5px] border border-border bg-background text-foreground shadow-lg">
          <div className="border-b border-border px-4 py-3 text-sm font-semibold">Notifications</div>
          {q.isLoading ? <div className="p-4 text-sm text-muted-foreground">Chargement…</div>
          : q.isError ? <div className="p-4 text-sm text-destructive">Impossible de charger les notifications.</div>
          : !q.data?.length ? <div className="p-4 text-sm text-muted-foreground">Aucune notification pour le moment.</div>
          : <ul className="max-h-96 divide-y divide-border overflow-y-auto">{q.data.map((n) => (
              <li key={n.id} className={`flex gap-3 px-4 py-3 text-sm ${n.read ? "" : "bg-surface"}`}>
                {n.status === "publie" ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success" /> : <XCircle size={18} className="mt-0.5 shrink-0 text-destructive" />}
                <div className="min-w-0">
                  <p><strong>{n.status === "publie" ? "Dépôt validé" : "Dépôt rejeté"}</strong> — <Link to="/enseignant" onClick={() => setOpen(false)} className="underline">{n.titre}</Link></p>
                  {n.status === "rejete" && n.reason && <p className="mt-1 text-muted-foreground">Motif : {n.reason}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(n.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</p>
                </div>
              </li>))}</ul>}
          {demo.isDemoMode && <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">Mode démonstration : notifications non persistées.</div>}
        </div>
      )}
    </div>
  );
}
