import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Modal } from "../../common";

interface QuickChatModalProps {
  open: boolean;
  onClose: () => void;
  contextBanner: string;
  suggestions: string[];
  generateReply: (prompt: string) => string;
}

interface QuickMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export function QuickChatModal({
  open,
  onClose,
  contextBanner,
  suggestions,
  generateReply,
}: QuickChatModalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<QuickMsg[]>([]);

  const handleAsk = (text?: string) => {
    const query = (text ?? input).trim();
    if (!query) return;
    const reply = generateReply(query);
    setHistory((prev) => [
      ...prev,
      { id: `qu-${Date.now()}`, role: "user", text: query },
      { id: `qa-${Date.now() + 1}`, role: "assistant", text: reply },
    ]);
    if (!text) setInput("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleAsk();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Quick Chat"
      subtitle="Workspace assistant for Locally inc."
    >
      <div className="space-y-3 text-[13px]">
        <div className="rounded-md border border-border-subtle bg-bg-sidebar p-3 text-[12.5px] text-text-secondary">
          {contextBanner}
        </div>

        {history.length === 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleAsk(item)}
                className="rounded-md border border-border-default bg-white px-2.5 py-1 text-[12px] font-medium text-text-primary transition-colors hover:bg-bg-subtle"
              >
                {item}
              </button>
            ))}
          </div>
        ) : (
          <div className="no-scrollbar max-h-52 space-y-2 overflow-y-auto pr-0.5">
            {history.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === "user"
                    ? "ml-auto max-w-[85%] rounded-md bg-bg-subtle px-3 py-2 text-[12.5px] text-text-primary"
                    : "rounded-md border border-border-subtle bg-white px-3 py-2 text-[12.5px] leading-relaxed whitespace-pre-wrap text-text-primary"
                }
              >
                {msg.text}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a quick question..."
            className="h-8 flex-1 rounded-md border border-border-default bg-white px-3 text-[12.5px] text-text-primary placeholder:text-text-placeholder focus:border-border-strong focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send quick question"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-white transition-colors hover:bg-primary-hover disabled:opacity-45"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </Modal>
  );
}
