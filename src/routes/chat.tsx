import { createFileRoute, Link, Outlet, useNavigate, useParams } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { createThread, deleteThread, listThreads, type Thread } from "@/lib/chat-db";
import { ChatContext } from "@/lib/chat-context";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "Study assistant — StudyPilot AI" },
      {
        name: "description",
        content: "Chat with StudyPilot AI to build, adjust and re-route your adaptive study plan.",
      },
      { property: "og:title", content: "Study assistant — StudyPilot AI" },
      { property: "og:description", content: "Build and re-route your study plan in conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatLayout,
});

type ChatContextValue = {
  userId: string;
  threads: Thread[];
  refreshThreads: () => Promise<void>;
  newThread: () => Promise<Thread | null>;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChatContext must be used inside the chat layout");
  return ctx;
}

function ChatLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [threads, setThreads] = useState<Thread[]>([]);
  const params = useParams({ strict: false }) as { threadId?: string };

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [loading, user, navigate]);

  const refreshThreads = useCallback(async () => {
    try {
      setThreads(await listThreads());
    } catch {
      toast.error("Couldn't load your saved chats.");
    }
  }, []);

  useEffect(() => {
    if (user) void refreshThreads();
  }, [user, refreshThreads]);

  const newThread = useCallback(async () => {
    if (!user) return null;
    try {
      const thread = await createThread(user.id);
      setThreads((prev) => [thread, ...prev]);
      return thread;
    } catch {
      toast.error("Couldn't start a new chat.");
      return null;
    }
  }, [user]);

  async function remove(id: string) {
    try {
      await deleteThread(id);
      setThreads((prev) => prev.filter((t) => t.id !== id));
      if (params.threadId === id) navigate({ to: "/chat" });
    } catch {
      toast.error("Couldn't delete that chat.");
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-background font-sans text-sm text-ink/50">
        Loading…
      </div>
    );
  }

  return (
    <ChatContext.Provider value={{ userId: user.id, threads, refreshThreads, newThread }}>
      <div className="h-screen flex bg-background">
        <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-line bg-panel">
          <div className="p-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="size-6 rounded-md bg-accent/15 grid place-items-center text-accent font-mono text-[11px] font-semibold ring-1 ring-accent/25">
                SP
              </div>
              <span className="font-sans font-semibold text-ink text-sm">StudyPilot</span>
            </Link>
          </div>
          <div className="px-3">
            <button
              onClick={async () => {
                const t = await newThread();
                if (t) navigate({ to: "/chat/$threadId", params: { threadId: t.id } });
              }}
              className="w-full flex items-center gap-2 font-sans text-sm font-medium text-ink bg-accent px-3 py-2 rounded-[10px] ring-1 ring-accent/40"
            >
              <Plus className="size-4" /> New chat
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
            {threads.map((t) => (
              <div key={t.id} className="group flex items-center gap-1">
                <Link
                  to="/chat/$threadId"
                  params={{ threadId: t.id }}
                  className="flex-1 truncate font-sans text-sm text-ink/60 px-2.5 py-2 rounded-lg hover:bg-ink/5"
                  activeProps={{ className: "bg-ink/[0.07] text-ink" }}
                >
                  {t.title}
                </Link>
                <button
                  onClick={() => remove(t.id)}
                  aria-label="Delete chat"
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md text-ink/40 hover:text-ink"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ))}
            {threads.length === 0 ? (
              <p className="font-sans text-xs text-ink/40 px-2.5 py-2">No saved chats yet.</p>
            ) : null}
          </nav>
          <div className="p-3 border-t border-line">
            <p className="font-mono text-[10px] text-ink/40 truncate px-1 pb-2">{user.email}</p>
            <button
              onClick={async () => {
                await supabase.auth.signOut();
                navigate({ to: "/" });
              }}
              className="w-full flex items-center gap-2 font-sans text-sm text-ink/60 px-2.5 py-2 rounded-lg hover:bg-ink/5"
            >
              <LogOut className="size-4" /> Sign out
            </button>
          </div>
        </aside>
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </ChatContext.Provider>
  );
}
