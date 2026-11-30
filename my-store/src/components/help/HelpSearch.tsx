"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Search, X } from "lucide-react";

// ==================== 🔎 بحث فوري في مقالات المساعدة ====================
export type SearchItem = { slug: string; title: string; summary: string; category: string };

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[ً-ْ̀-ͯ]/g, "");

export default function HelpSearch({ items, placeholder, empty, size = "lg" }: { items: SearchItem[]; placeholder: string; empty: string; size?: "lg" | "md" }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const n = norm(q.trim());
  const results = useMemo(() => {
    if (!n) return [];
    const words = n.split(/\s+/);
    return items
      .map((it) => {
        const t = norm(it.title), s = norm(it.summary);
        const score = words.reduce((acc, w) => acc + (t.includes(w) ? 3 : 0) + (s.includes(w) ? 1 : 0), 0);
        return { it, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 7)
      .map((r) => r.it);
  }, [items, n]);
  const lg = size === "lg";

  return (
    <div ref={box} className="relative" onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <Search className={`pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 text-white/40 ${lg ? "h-5 w-5" : "h-4 w-4"}`} />
      <input
        type="search"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`w-full rounded-full border border-white/10 bg-white/[0.05] text-white outline-none transition placeholder:text-white/35 focus:border-amber-300/50 focus:bg-white/[0.07] focus:ring-4 focus:ring-amber-300/10 [&::-webkit-search-cancel-button]:hidden ${lg ? "h-16 pe-14 ps-14 text-base shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]" : "h-11 pe-10 ps-12 text-sm"}`}
      />
      {q && (
        <button type="button" onClick={() => setQ("")} aria-label="Clear" className="absolute end-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/50 hover:bg-white/10 hover:text-white">
          <X className="h-4 w-4" />
        </button>
      )}
      {open && n && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#161A21] p-1.5 text-start shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]">
          {results.length ? (
            results.map((r) => (
              <Link key={r.slug} href={`/help/${r.slug}`} className="group flex items-start gap-3 rounded-xl px-3.5 py-3 transition hover:bg-white/[0.05]">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-white">{r.title}</span>
                  <span className="mt-0.5 block truncate text-xs text-white/45">{r.category} · {r.summary}</span>
                </span>
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-white/20 transition group-hover:text-amber-300 rtl:-scale-x-100" />
              </Link>
            ))
          ) : (
            <p className="px-4 py-5 text-center text-sm text-white/45">{empty}</p>
          )}
        </div>
      )}
    </div>
  );
}
