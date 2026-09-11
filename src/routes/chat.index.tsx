import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useChatContext } from "@/lib/chat-context";

export const Route = createFileRoute("/chat/")({
  component: ChatIndex,
});

function ChatIndex() {
  const { newThread } = useChatContext();
  const navigate = useNavigate();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void newThread().then((thread) => {
      if (thread) navigate({ to: "/chat/$threadId", params: { threadId: thread.id }, replace: true });
    });
  }, [newThread, navigate]);

  return (
    <div className="h-full grid place-items-center font-sans text-sm text-ink/50">
      Starting a new chat…
    </div>
  );
}
