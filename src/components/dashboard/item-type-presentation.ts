import { Code, Code2, File, Image, Link, Link2, Sparkles, StickyNote, Terminal, type LucideIcon } from "lucide-react";

export const TYPE_ICONS: Record<string, LucideIcon> = { Code, Code2, File, Image, Link, Link2, Sparkles, StickyNote, Terminal };

export function getItemTypeSlug(name: string) {
  return `${name.toLowerCase()}s`;
}

export const TYPE_COLORS: Record<string, string> = {
  "#3b82f6": "border-blue-500/60 text-blue-500",
  "#8b5cf6": "border-violet-500/60 text-violet-500",
  "#f97316": "border-orange-500/60 text-orange-500",
  "#fde047": "border-yellow-300/60 text-yellow-300",
  "#6b7280": "border-gray-500/60 text-gray-500",
  "#ec4899": "border-pink-500/60 text-pink-500",
  "#10b981": "border-emerald-500/60 text-emerald-500",
};
