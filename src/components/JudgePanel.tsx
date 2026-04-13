"use client";

import { Restaurant } from "@/lib/types";

interface JudgePanelProps {
  restaurants: Restaurant[];
  onJudge: (name: string, approved: boolean) => void;
  onClose: () => void;
}

export default function JudgePanel({ restaurants, onJudge, onClose }: JudgePanelProps) {
  const recent = restaurants.slice(0, 6);

  return (
    <div className="absolute right-4 top-4 w-[320px] bg-white rounded-2xl overflow-hidden flex flex-col z-20"
      style={{ boxShadow: "0 8px 32px rgba(45,32,21,0.12)", maxHeight: "calc(100% - 100px)" }}>
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-[#F0E6DB] flex items-center justify-between">
        <div>
          <div className="text-[15px] font-bold flex items-center gap-1.5">🏅 혼밥 명당 추천</div>
          <div className="text-[11px] text-[#A39585]">새로 제보된 곳을 평가해 주세요</div>
        </div>
        <button onClick={onClose} className="text-lg text-[#A39585] hover:text-[#6B5B4D] p-1">✕</button>
      </div>

      {/* List */}
      <div className="overflow-y-auto flex-1">
        {recent.map((r) => (
          <div key={r.id} className="px-4 py-3 border-b border-[#F0E6DB] hover:bg-[#FFF3E8] transition-colors cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="text-[15px]">{r.icon}</span>
              <span className="text-[13px] font-semibold flex-1 truncate">{r.name}</span>
              <span className="text-[13px] font-bold text-[#FF8C42]">{r.price}</span>
            </div>
            <div className="text-[11px] text-[#A39585] mt-1">{r.address}</div>
            <div className="text-[10px] text-[#A39585] mt-0.5">{r.createdAt} 등록</div>
            <div className="flex gap-1.5 mt-2">
              <button onClick={() => onJudge(r.name, true)}
                className="px-3 py-1 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition">
                👍 인정
              </button>
              <button onClick={() => onJudge(r.name, false)}
                className="px-3 py-1 rounded-lg text-[11px] font-semibold bg-red-50 text-red-700 hover:bg-red-100 transition">
                👎 별로
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
