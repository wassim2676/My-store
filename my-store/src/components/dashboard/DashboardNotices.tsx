"use client";

import { useEffect, useRef } from "react";

// ==================== 📢 تنبيهات أعلى لوحة التحكم (تأكيد البريد، طلبات الفريق...) ====================
// تأخذ نفس عرض محتوى الصفحة التي تحتها (صفحات اللوحة تختلف: 6xl / 5xl / 2xl) فتبدو جزءاً منها.
export default function DashboardNotices({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const fit = () => {
      // أول عنصر بعد التنبيهات = الحاوية الرئيسية للصفحة (mx-auto max-w-…)
      const page = box.nextElementSibling as HTMLElement | null;
      const w = page?.getBoundingClientRect().width;
      box.style.maxWidth = w && w > 200 ? `${Math.round(w)}px` : "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    const page = box.nextElementSibling;
    if (page) ro.observe(page);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div ref={ref} className="mx-auto mb-6 w-full max-w-6xl space-y-3 empty:hidden">
      {children}
    </div>
  );
}
