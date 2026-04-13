"use client";

import { Restaurant } from "@/lib/types";

interface RankingPanelProps {
  restaurants: Restaurant[];
  onSelect: (restaurant: Restaurant) => void;
}

export default function RankingPanel({ restaurants, onSelect }: RankingPanelProps) {
  const sorted = [...restaurants].sort((a, b) => b.score - a.score).slice(0, 10);

  return (
    <div className="w-[280px] bg-white border-r border-[#F0E6DB] overflow-y-auto flex-shrink-0">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#F0E6DB] flex items-center justify-between">
        <span className="text-base font-bold">🏆 혼밥 랭킹</span>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-xl bg-[#FFF3E8] text-[#FF8C42]">
          이 지역
        </span>
      </div>

      {/* List */}
      {sorted.map((r, i) => (
        <button key={r.id} onClick={() => onSelect(r)}
          className="w-full px-4 py-3.5 border-b border-[#F0E6DB] flex items-center gap-3 text-left transition-colors hover:bg-[#FFF3E8]">
          <span className="text-[15px] font-extrabold text-[#FF8C42] min-w-[24px]">
            #{i + 1}
          </span>
          <span className="text-base">{r.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{r.name}</div>
            <div className="text-xs text-[#A39585] mt-0.5">
              {r.address.split(" ").slice(0, 2).join(" ")} · {r.price}
            </div>
          </div>
          <div className="text-xs font-bold text-[#FF8C42]">⭐ {r.score}</div>
        </button>
      ))}
    </div>
  );
}
