"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/lib/hooks/useBadges";

interface Props {
  badge: Badge | null;
  onDismiss: () => void;
}

export function BadgePopup({ badge, onDismiss }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (badge) {
      setVisible(true);
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(onDismiss, 300);
      }, 3500);
      return () => clearTimeout(t);
    }
  }, [badge, onDismiss]);

  if (!badge) return null;

  return (
    <div
      className={`fixed inset-0 flex items-end justify-center pb-10 z-50 pointer-events-none transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white border-2 border-yellow-300 rounded-3xl shadow-2xl px-6 py-5 flex items-center gap-4 max-w-xs w-full mx-4 pointer-events-auto transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-8"
        }`}
        onClick={onDismiss}
      >
        <div className="text-5xl celebrate-pop">{badge.icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest mb-0.5">
            뱃지 획득!
          </p>
          <p className="font-extrabold text-slate-800 text-base truncate">{badge.name}</p>
          <p className="text-xs text-slate-400 truncate">{badge.description}</p>
        </div>
      </div>
    </div>
  );
}
