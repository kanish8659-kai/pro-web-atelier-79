import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { UIMessage } from "ai";
import { toast } from "sonner";
import { ChatWindow } from "@/components/chat-window";
import { loadMessages } from "@/lib/chat-db";
import { useChatContext } from "@/lib/chat-context";

export const Route = createFileRoute("/chat/$threadId")({
  component: ThreadPage,
});

function ThreadPage() {
  const { threadId } = Route.useParams();
  const { userId, threads, refreshThreads } = useChatContext();
  const [messages, setMessages] = useState<UIMessage[] | null>(null);

  useEffect(() => {
    let active = true;
    setMessages(null);
    loadMessages(threadId)
      .then((loaded) => {
        if (active) setMessages(loaded);
      })
      .catch(() => {
        if (active) setMessages([]);
        toast.error("Couldn't load this chat.");
      });
    return () => {
      active = false;
    };
  }, [threadId]);

  if (!messages) {
    return (
      <div className="h-full grid place-items-center font-sans text-sm text-ink/50">Loading chat…</div>
    );
  }

  const title = threads.find((t) => t.id === threadId)?.title ?? "New chat";

  return (
    <ChatWindow
      key={threadId}
      threadId={threadId}
      userId={userId}
      initialMessages={messages}
      threadTitle={title}
      onThreadUpdated={() => void refreshThreads()}
    />
  );
}
