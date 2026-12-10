import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useServerFn } from "@tanstack/react-start";
import { askAssistant } from "@/lib/assistant.functions";

type Msg = { role: "user" | "assistant"; content: string };
const KEY = "nyumbacare-concierge";
const WHATSAPP_NUMBER = "254184172735";
const greeting: Msg = {
  role: "assistant",
  content:
    "Karibu. I'm the NyumbaCare Concierge. Ask me about our services or our process, or I can help you start a quote.",
};
const suggestions = [
  "What services do you offer?",
  "How does your process work?",
  "Help me get a quote",
];

function buildWhatsAppReportUrl(msgs: Msg[]): string {
  const fullText = msgs.map((m) => m.content).join("\n");
  const reportMatch = fullText.match(/\[REPORT\]([\s\S]*?)\[\/REPORT\]/i);

  let reportBody: string;
  if (reportMatch?.[1]?.trim()) {
    reportBody = reportMatch[1].trim();
  } else {
    const userNotes = msgs
      .filter((m) => m.role === "user")
      .map((m) => `- ${m.content.trim()}`)
      .join("\n");
    reportBody = userNotes
      ? `Client notes from NyumbaCare Concierge:\n${userNotes}`
      : "Client would like to request a quote or assistance from NyumbaCare Kenya (Kilifi).";
  }

  const message = `NyumbaCare Kenya — Concierge Report\n\n${reportBody}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function Assistant() {
  const ask = useServerFn(askAssistant);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [sessionId, setSessionId] = useState("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved?.sessionId) {
        setSessionId(saved.sessionId);
        if (saved.msgs?.length) setMsgs(saved.msgs);
        return;
      }
    } catch {}
    setSessionId(crypto.randomUUID());
  }, []);

  useEffect(() => {
    if (sessionId) localStorage.setItem(KEY, JSON.stringify({ sessionId, msgs }));
  }, [sessionId, msgs]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, busy, open]);

  useEffect(() => {
    if (open && !busy) inputRef.current?.focus();
  }, [open, busy]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy || !sessionId) return;
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const history = next.filter((m, i) => !(i === 0 && m === greeting)).slice(-30);
      const r = await ask({ data: { sessionId, messages: history } });
      setMsgs((m) => [...m, { role: "assistant", content: r.error ?? r.reply }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Something went wrong. You can tap **Send Report to WhatsApp** below or reach us on WhatsApp at **+254 184 172 735**.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  const whatsappReportUrl = buildWhatsAppReportUrl(msgs);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close concierge" : "Open concierge chat"}
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[60] ${open ? "hidden sm:grid" : "grid"} h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground glow transition-transform duration-500 hover:scale-105`}
      >
        {open ? (
          <span className="text-2xl leading-none">×</span>
        ) : (
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            aria-hidden
          >
            <path d="M3 11 12 4l9 7" />
            <path d="M5 10v9h14v-9" />
            <path d="M9 15h6" />
          </svg>
        )}
      </button>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 z-[59] flex h-[85dvh] flex-col glass animate-rise sm:inset-x-auto sm:bottom-24 sm:right-5 sm:h-[600px] sm:w-[400px]"
          style={{ animationDuration: "0.6s" }}
          role="dialog"
          aria-label="NyumbaCare Concierge"
        >
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <span className="h-2 w-2 rounded-full bg-primary glow" />
            <div className="min-w-0">
              <p className="font-display text-xl leading-none">NyumbaCare Concierge</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
                Here to guide you
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto p-2 text-2xl leading-none sm:hidden"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div
                  key={i}
                  className="ml-auto max-w-[85%] bg-primary px-4 py-3 text-sm text-primary-foreground"
                >
                  {m.content}
                </div>
              ) : (
                <div
                  key={i}
                  className="max-w-[92%] text-sm leading-relaxed text-foreground/90 [&_a]:text-primary [&_a]:underline [&_li]:ml-4 [&_li]:list-disc [&_p+p]:mt-2 [&_strong]:text-foreground [&_ul]:my-2"
                >
                  <ReactMarkdown>
                    {m.content.replace(/\[REPORT\]|\[\/REPORT\]/gi, "").trim()}
                  </ReactMarkdown>
                </div>
              ),
            )}

            {busy && (
              <div className="flex gap-1.5" aria-label="Typing">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                    style={{ animationDelay: `${d * 150}ms` }}
                  />
                ))}
              </div>
            )}

            {msgs.length === 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="border border-border px-3 py-2 text-xs text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="border-t border-border px-3 pt-2.5">
            <a
              href={whatsappReportUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-sm border border-primary/50 bg-primary/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Send Report to WhatsApp
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={1}
              placeholder="Ask anything…"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-base outline-hidden placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="btn-coral !px-4 !py-3 disabled:opacity-40"
              aria-label="Send"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}