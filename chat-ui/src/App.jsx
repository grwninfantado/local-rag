import { useEffect, useRef, useState } from "react";

const API = "http://localhost:8000";
const INITIAL_MESSAGE = {
  role: "assistant",
  content: "Ask me anything about your documents.",
};

const CITATION_PATTERN =
  /\[([A-Za-z0-9_.\-/]+\.(?:pdf|md|txt|docx|sql|csv|xlsx|xls)(?:#[^\]\s:]+)?:\d+(?:\s*[-,]\s*\d+)*)\]/g;
const INLINE_PATTERN =
  /(\[[A-Za-z0-9_.\-/]+\.(?:pdf|md|txt|docx|sql|csv|xlsx|xls)(?:#[^\]\s:]+)?:\d+(?:\s*[-,]\s*\d+)*\]|\*\*[^*\n]+\*\*|`[^`\n]+`)/g;

function getCitationMeta(cite) {
  if (cite.startsWith("REF_")) {
    return {
      layer: "Required",
      badge: "border-indigo-200 bg-indigo-50 text-indigo-700",
    };
  }
  if (cite.startsWith("EX_")) {
    return {
      layer: "Executed",
      badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    };
  }
  if (/^(A[2-6]|MT|FB)_/.test(cite)) {
    return {
      layer: "Documented",
      badge: "border-amber-200 bg-amber-50 text-amber-800",
    };
  }
  return {
    layer: "Source",
    badge: "border-slate-300 bg-white text-slate-700",
  };
}

function extractCitations(text) {
  const seen = new Set();
  const list = [];
  for (const match of text.matchAll(CITATION_PATTERN)) {
    const cite = match[1];
    if (!seen.has(cite)) {
      seen.add(cite);
      list.push(cite);
    }
  }
  return list;
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseTextBlocks(segment) {
  const lines = segment.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2].trim() });
      i += 1;
      continue;
    }

    if (
      line.trim().startsWith("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())
    ) {
      const headers = parseTableRow(line);
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "quote", lines: quoteLines });
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const m = lines[i].match(/^(\s*)[-*+]\s+(.+)$/);
        items.push({ indent: m[1].includes("\t") || m[1].length >= 2, text: m[2] });
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        const m = lines[i].match(/^(\s*)\d+[.)]\s+(.+)$/);
        items.push({ indent: m[1].includes("\t") || m[1].length >= 2, text: m[2] });
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+[.)]\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !(
        lines[i].trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())
      )
    ) {
      paraLines.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "p", lines: paraLines });
  }

  return blocks;
}

function InlineText({ text }) {
  return text.split(INLINE_PATTERN).map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("[") && part.endsWith("]")) {
      const cite = part.slice(1, -1);
      const meta = getCitationMeta(cite);
      return (
        <span
          key={idx}
          title={`${meta.layer}: ${cite}`}
          className={`mx-0.5 inline-flex items-center rounded border px-1.5 py-0.5 align-baseline font-mono text-[11px] leading-tight font-medium ${meta.badge}`}
        >
          {cite}
        </span>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedPassage({ content }) {
  const segments = content.split(/(```[^\n]*\n?[\s\S]*?(?:```|$))/g);

  return (
    <div className="space-y-2.5 leading-relaxed text-slate-800">
      {segments.map((seg, sIdx) => {
        if (!seg) return null;
        if (seg.startsWith("```")) {
          const langMatch = seg.match(/^```([^\n]*)\n?/);
          const lang = langMatch ? langMatch[1].trim() : "";
          const code = seg.replace(/^```[^\n]*\n?/, "").replace(/```$/, "").replace(/\n$/, "");
          return (
            <div key={sIdx} className="overflow-hidden rounded-lg bg-slate-900 text-slate-100">
              {lang && (
                <div className="border-b border-slate-700/80 px-3 py-1 font-mono text-[10px] tracking-wide text-slate-400 uppercase">
                  {lang}
                </div>
              )}
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        const blocks = parseTextBlocks(seg);
        return blocks.map((block, bIdx) => {
          const key = `${sIdx}-${bIdx}`;
          if (block.type === "heading") {
            const size = block.level <= 2 ? "text-base" : "text-sm";
            return (
              <h3 key={key} className={`pt-1 font-semibold text-slate-900 ${size}`}>
                <InlineText text={block.text} />
              </h3>
            );
          }
          if (block.type === "quote") {
            return (
              <blockquote
                key={key}
                className="border-l-2 border-slate-300 pl-3 text-slate-600 italic"
              >
                {block.lines.map((line, lIdx) => (
                  <p key={lIdx}>
                    <InlineText text={line} />
                  </p>
                ))}
              </blockquote>
            );
          }
          if (block.type === "ul") {
            return (
              <ul key={key} className="list-disc space-y-1 pl-5">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className={item.indent ? "ml-4 list-[circle]" : ""}>
                    <InlineText text={item.text} />
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === "ol") {
            return (
              <ol key={key} className="list-decimal space-y-1 pl-5">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className={item.indent ? "ml-4" : ""}>
                    <InlineText text={item.text} />
                  </li>
                ))}
              </ol>
            );
          }
          if (block.type === "table") {
            return (
              <div key={key} className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700">
                    <tr>
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx} className="border-b border-slate-200 px-2.5 py-1.5 font-semibold">
                          <InlineText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-100 last:border-b-0">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-1.5 align-top">
                            <InlineText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          return (
            <p key={key} className="whitespace-pre-wrap">
              {block.lines.map((line, lIdx) => (
                <span key={lIdx}>
                  {lIdx > 0 && <br />}
                  <InlineText text={line} />
                </span>
              ))}
            </p>
          );
        });
      })}
    </div>
  );
}

export default function App() {
  const sessionIdRef = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setLoading(true);
    try {
      const res = await fetch(`${API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionIdRef.current, message: text }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: `Error: ${err.message}`, error: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function resetChat() {
    if (loading) return;
    sessionIdRef.current = crypto.randomUUID();
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setCopiedIdx(null);
  }

  function copyAnswer(text, idx) {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopiedIdx(idx);
        setTimeout(() => {
          setCopiedIdx((current) => (current === idx ? null : current));
        }, 1500);
      })
      .catch(() => {});
  }

  return (
    <div className="mx-auto flex h-screen max-w-3xl flex-col bg-white text-slate-900">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <span className="font-semibold">Document Assistant</span>
        <button
          type="button"
          onClick={resetChat}
          disabled={loading}
          className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          New chat
        </button>
      </header>

      <main className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((m, i) => {
          const isUser = m.role === "user";
          const isReply = !isUser && !m.error && i > 0;
          const citations = isReply ? extractCitations(m.content) : [];

          return (
            <div key={i} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
                  isUser
                    ? "whitespace-pre-wrap bg-blue-600 text-white"
                    : m.error
                    ? "whitespace-pre-wrap bg-red-50 text-red-700"
                    : "border border-slate-200/70 bg-slate-50 text-slate-900"
                }`}
              >
                {isUser || m.error ? m.content : <FormattedPassage content={m.content} />}

                {isReply && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {citations.length > 0 ? (
                        <>
                          <span className="text-[11px] font-medium text-slate-500">Cited:</span>
                          {citations.map((cite) => {
                            const meta = getCitationMeta(cite);
                            return (
                              <span
                                key={cite}
                                title={`${meta.layer}: ${cite}`}
                                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium ${meta.badge}`}
                              >
                                <span className="font-sans text-[10px] opacity-75">{meta.layer}</span>
                                <span>{cite}</span>
                              </span>
                            );
                          })}
                        </>
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          No [file:chunk] citations included in reply
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => copyAnswer(m.content, i)}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
                    >
                      {copiedIdx === i ? "Copied" : "Copy"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {loading && <div className="text-sm text-slate-400">Thinking…</div>}
        <div ref={bottomRef} />
      </main>

      <form onSubmit={send} className="flex gap-2 border-t p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question…"
          className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          disabled={loading || !input.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
