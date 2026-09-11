import { supabase } from "@/integrations/supabase/client";
import type { UIMessage } from "ai";

export type Thread = {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
};

export async function listThreads(): Promise<Thread[]> {
  const { data, error } = await supabase
    .from("chat_threads")
    .select("id,title,created_at,updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createThread(userId: string, title = "New chat"): Promise<Thread> {
  const { data, error } = await supabase
    .from("chat_threads")
    .insert({ user_id: userId, title })
    .select("id,title,created_at,updated_at")
    .single();
  if (error) throw error;
  return data;
}

export async function renameThread(threadId: string, title: string) {
  const { error } = await supabase.from("chat_threads").update({ title }).eq("id", threadId);
  if (error) throw error;
}

export async function deleteThread(threadId: string) {
  const { error } = await supabase.from("chat_threads").delete().eq("id", threadId);
  if (error) throw error;
}

export async function loadMessages(threadId: string): Promise<UIMessage[]> {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("id,role,content,created_at")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    id: row.id,
    role: row.role === "assistant" ? "assistant" : "user",
    parts: [{ type: "text" as const, text: row.content }],
  })) as UIMessage[];
}

export async function saveMessage(
  threadId: string,
  userId: string,
  role: "user" | "assistant",
  content: string,
) {
  const { error } = await supabase
    .from("chat_messages")
    .insert({ thread_id: threadId, user_id: userId, role, content });
  if (error) throw error;
  await supabase
    .from("chat_threads")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", threadId);
}

export function messageText(message: UIMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("")
    .trim();
}
