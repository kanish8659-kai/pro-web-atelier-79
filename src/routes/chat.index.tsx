import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useChatContext } from "@/lib/chat-context";

export const Route = createFileRoute("/chat/")({
  component: ChatIndex,
});

function ChatIndex() {
  const { newThread, threads } = useChatContext();
  const navigate = useNavigate();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const empty = threads.find((t) => t.title === "New chat");
    if (empty) {
      navigate({ to: "/chat/$threadId", params: { threadId: empty.id }, replace: true });
      return;
    }
    void newThread().then((thread) => {
      if (thread) navigate({ to: "/chat/$threadId", params: { threadId: thread.id }, replace: true });
    });
  }, [newThread, navigate, threads]);

  return (
    <div className="h-full grid place-items-center font-sans text-sm text-ink/50">
      Starting a new chat…
    </div>
  );
}
