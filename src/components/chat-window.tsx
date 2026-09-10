import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { messageText, renameThread, saveMessage } from "@/lib/chat-db";

const SUGGESTIONS = [
  "My physics exam is in 3 weeks and I have 2 hours a night — plan it.",
  "I missed yesterday's chemistry block. Re-route the rest of my week.",
  "Build a revision schedule for calculus, my weakest topic is integrals.",
];

export function ChatWindow({
  threadId,
  userId,
  initialMessages,
  threadTitle,
  onThreadUpdated,
}: {
  threadId: string;
  userId: string;
  initialMessages: UIMessage[];
  threadTitle: string;
  onThreadUpdated: () => void;
}) {
  const [text, setText] = useState("");
  const titledRef = useRef(threadTitle !== "New plan");
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);

  const { messages, sendMessage, status } = useChat({
    id: threadId,
    messages: initialMessages,
    transport,
    onFinish: ({ message }) => {
      const content = messageText(message);
      if (!content) return;
      saveMessage(threadId, userId, "assistant", content)
        .then(onThreadUpdated)
        .catch(() => toast.error("Couldn't save that reply."));
    },
    onError: (error) => toast.error(error.message || "The assistant is unavailable right now."),
  });

  useEffect(() => {
    titledRef.current = threadTitle !== "New plan";
  }, [threadId, threadTitle]);

  const busy = status === "submitted" || status === "streaming";

  async function send(value: string) {
    const content = value.trim();
    if (!content || busy) return;
    setText("");
    sendMessage({ text: content });
    try {
      await saveMessage(threadId, userId, "user", content);
      if (!titledRef.current) {
        titledRef.current = true;
        await renameThread(threadId, content.slice(0, 60));
      }
      onThreadUpdated();
    } catch {
      toast.error("Couldn't save your message.");
    }
  }

  return (
    <div className="flex flex-col h-full">
      <Conversation className="flex-1">
        <ConversationContent className="max-w-3xl mx-auto w-full px-4 py-8">
          {messages.length === 0 ? (
            <ConversationEmptyState
              title="What are you studying for?"
              description="Tell StudyPilot your exams, subjects and the hours you actually have."
            >
              <div className="flex flex-col gap-2 mt-5 w-full max-w-md">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left font-sans text-sm text-ink/70 px-3.5 py-2.5 rounded-[10px] ring-1 ring-ink/10 hover:bg-panel transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((message) => (
              <Message from={message.role} key={message.id}>
                <MessageContent
                  className={
                    message.role === "user"
                      ? "bg-ink text-paper rounded-[14px]"
                      : "bg-transparent text-ink p-0"
                  }
                >
                  {message.parts.map((part, i) =>
                    part.type === "text" ? (
                      <MessageResponse key={i}>{part.text}</MessageResponse>
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))
          )}
          {status === "submitted" ? (
            <Shimmer className="font-sans text-sm">Thinking…</Shimmer>
          ) : null}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t border-line bg-background/90 backdrop-blur">
        <div className="max-w-3xl mx-auto w-full px-4 py-4">
          <PromptInput
            onSubmit={(_message, event) => {
              event.preventDefault();
              void send(text);
            }}
          >
            <PromptInputTextarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask for a plan, or tell StudyPilot what changed…"
            />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit status={status} disabled={!text.trim() || busy} />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
