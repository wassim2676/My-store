import { BarChart3, Globe, Package, Palette, PenLine, Rocket, UserCog } from "lucide-react";
import type { HelpCategory } from "@/content/help";

// أيقونة كل فئة في مكتبة المساعدة
const MAP = { rocket: Rocket, package: Package, palette: Palette, pen: PenLine, chart: BarChart3, globe: Globe, user: UserCog } as const;

export default function HelpIcon({ name, className = "h-5 w-5" }: { name: HelpCategory["icon"]; className?: string }) {
  const I = MAP[name] ?? Rocket;
  return <I className={className} />;
}
