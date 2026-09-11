import { createContext, useContext } from "react";
import type { Thread } from "@/lib/chat-db";

export type ChatContextValue = {
  userId: string;
  threads: Thread[];
  refreshThreads: () => Promise<void>;
  newThread: () => Promise<Thread | null>;
};

export const ChatContext = createContext<ChatContextValue | null>(null);

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChatContext must be used inside the chat layout");
  return ctx;
}
