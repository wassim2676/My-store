"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, FileText, RotateCcw } from "lucide-react";

// ==================== 🧭 مسار الدليل: مراحل + مهام قابلة للتأشير (التقدّم محفوظ على الجهاز) ====================
export type StageView = {
  id: string;
  title: string;
  intro: string;
  tasks: string[];
  help: { slug: string; title: string }[];
  blog: { slug: string; title: string }[];
};
type Labels = { progress: string; stage: string; tasksDone: string; howTo: string; reading: string; reset: string; done: string };

const KEY = "ps-guide-progress-v1";

export default function GuideBoard({ stages, labels }: { stages: StageView[]; labels: Labels }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState(stages[0]?.id);

  // استرجاع التقدّم المحفوظ (يُؤجَّل لما بعد العرض الأول لتفادي اختلاف الترطيب)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) setDone(JSON.parse(raw));
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // المرحلة الحالية أثناء التمرير
  useEffect(() => {
    const onScroll = () => {
      let cur = stages[0]?.id;
      for (const s of stages) {
        const el = document.getElementById(`stage-${s.id}`);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = s.id;
      }
      setActive(cur);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [stages]);

  const toggle = (k: string) => {
    setDone((prev) => {
      const next = { ...prev, [k]: !prev[k] };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const reset = () => {
    setDone({});
    try { localStorage.removeItem(KEY); } catch {}
  };

  const total = stages.reduce((n, s) => n + s.tasks.length, 0);
  const count = stages.reduce((n, s) => n + s.tasks.filter((_, i) => done[`${s.id}:${i}`]).length, 0);
  const pct = total ? Math.round((count / total) * 100) : 0;
  const stageDone = (s: StageView) => s.tasks.every((_, i) => done[`${s.id}:${i}`]);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_minmax(0,1fr)]">
      {/* 🧭 التقدّم والمراحل */}
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-white/85">{labels.progress}</p>
            <span className="text-xs tabular-nums text-white/45">{count}/{total} {labels.tasksDone}</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full rounded-full bg-amber-400 transition-[width] duration-300" style={{ width: `${pct}%` }} />
          </div>
          <ol className="mt-6 space-y-1">
            {stages.map((s, i) => {
              const on = active === s.id;
              const ok = stageDone(s);
              return (
                <li key={s.id}>
                  <a href={`#stage-${s.id}`} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition ${on ? "bg-amber-300/[0.08] text-white" : "text-white/55 hover:bg-white/[0.04] hover:text-white"}`}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${ok ? "bg-emerald-400 text-black" : on ? "bg-amber-400 text-black" : "bg-white/[0.07] text-white/60"}`}>
                      {ok ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    <span className="leading-snug">{s.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          {count > 0 && (
            <button type="button" onClick={reset} className="mt-5 inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white">
              <RotateCcw className="h-3.5 w-3.5" /> {labels.reset}
            </button>
          )}
        </div>
      </aside>

      {/* 📚 المراحل */}
      <div className="min-w-0 space-y-6">
        {/* شريط التقدّم للهاتف */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0F15] p-5 lg:hidden">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">{labels.progress}</span>
            <span className="tabular-nums text-white/45">{count}/{total}</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} /></div>
        </div>

        {stages.map((s, i) => {
          const ok = stageDone(s);
          return (
            <section key={s.id} id={`stage-${s.id}`} className={`scroll-mt-24 rounded-3xl border bg-[#0C0F15] p-7 transition sm:p-9 ${ok ? "border-emerald-400/25" : "border-white/[0.08]"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-black">{i + 1}</span>
                  <h2 className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">{s.title}</h2>
                </div>
                {ok && <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300"><Check className="h-3.5 w-3.5" /> {labels.done}</span>}
              </div>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-white/60">{s.intro}</p>

              {/* المهام */}
              <ul className="mt-7 space-y-2.5">
                {s.tasks.map((t, ti) => {
                  const k = `${s.id}:${ti}`;
                  const on = !!done[k];
                  return (
                    <li key={k}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(k)}
                        className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-start text-[15px] transition ${on ? "border-emerald-400/25 bg-emerald-400/[0.05] text-white/55" : "border-white/[0.08] bg-white/[0.02] text-white/85 hover:border-white/20"}`}
                      >
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${on ? "border-emerald-400 bg-emerald-400 text-black" : "border-white/25"}`}>
                          {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        </span>
                        <span className={on ? "line-through decoration-white/30" : ""}>{t}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* روابط */}
              {(s.help.length > 0 || s.blog.length > 0) && (
                <div className="mt-7 grid gap-6 border-t border-white/[0.06] pt-6 sm:grid-cols-2">
                  {s.help.length > 0 && (
                    <div>
                      <p className="text-[13px] font-semibold text-white/60">{labels.howTo}</p>
                      <ul className="mt-3 space-y-2">
                        {s.help.map((h) => (
                          <li key={h.slug}>
                            <Link href={`/help/${h.slug}`} className="group flex items-center gap-2 text-sm text-white/75 hover:text-white">
                              <FileText className="h-4 w-4 shrink-0 text-amber-300/80" /> <span className="flex-1">{h.title}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-white/20 group-hover:text-amber-300" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {s.blog.length > 0 && (
                    <div>
                      <p className="text-[13px] font-semibold text-white/60">{labels.reading}</p>
                      <ul className="mt-3 space-y-2">
                        {s.blog.map((b) => (
                          <li key={b.slug}>
                            <Link href={`/blog/${b.slug}`} className="group flex items-center gap-2 text-sm text-white/75 hover:text-white">
                              <BookOpen className="h-4 w-4 shrink-0 text-amber-300/80" /> <span className="flex-1">{b.title}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-white/20 group-hover:text-amber-300" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
