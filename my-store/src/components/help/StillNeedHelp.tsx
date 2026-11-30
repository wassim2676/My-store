import Link from "next/link";
import { HelpCircle, Mail } from "lucide-react";
import { LIB_UI, loc } from "@/content/help";

/** شريط "ما زلت تحتاج مساعدة؟" — مشترك مع صفحات المقالات */
export default function StillNeedHelp({ locale }: { locale: string }) {
  const u = (k: string) => loc(LIB_UI[k], locale);
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#12151C] to-[#0A0C11] p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-serif text-2xl font-semibold">{u("stillTitle")}</h2>
          <p className="mt-2 text-white/55">{u("stillText")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-300">
            <Mail className="h-4 w-4" /> {u("contact")}
          </Link>
          <Link href="/faq" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/30">
            <HelpCircle className="h-4 w-4" /> {u("faq")}
          </Link>
        </div>
      </div>
    </section>
  );
}
