"use client";

import { useState, useMemo } from "react";
import { Restaurant, Category } from "@/lib/types";
import RankingPanel from "./RankingPanel";
import JudgePanel from "./JudgePanel";

interface MapViewProps {
  restaurants: Restaurant[];
  onToast: (msg: string) => void;
}

type Filter = "all" | Category | "score";

const filters: { id: Filter; icon: string; label: string }[] = [
  { id: "all", icon: "🍽️", label: "전체" },
  { id: "honbab", icon: "🍚", label: "혼밥" },
  { id: "honsul", icon: "🍺", label: "혼술" },
  { id: "honcafe", icon: "☕", label: "혼카페" },
  { id: "score", icon: "⭐", label: "4.0+" },
];

function getScoreColor(score: number) {
  if (score >= 4.5) return "#4CAF50";
  if (score >= 4.0) return "#FF8C42";
  return "#FF7043";
}

// Convert lat/lng to percentage position on our simulated map
function toPosition(lat: number, lng: number) {
  const minLat = 37.585, maxLat = 37.680;
  const minLng = 127.005, maxLng = 127.095;
  const x = ((lng - minLng) / (maxLng - minLng)) * 80 + 5;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 80 + 5;
  return { x: Math.min(90, Math.max(5, x)), y: Math.min(85, Math.max(5, y)) };
}

export default function MapView({ restaurants, onToast }: MapViewProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [showJudge, setShowJudge] = useState(true);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return restaurants;
    if (activeFilter === "score") return restaurants.filter((r) => r.score >= 4.0);
    return restaurants.filter((r) => r.category === activeFilter);
  }, [restaurants, activeFilter]);

  return (
    <div className="flex h-full">
      {/* Ranking */}
      <RankingPanel restaurants={restaurants} onSelect={(r) => {
        setSelectedRestaurant(r);
        onToast(`📍 ${r.name}으로 이동!`);
      }} />

      {/* Map Area */}
      <div className="flex-1 relative overflow-hidden" style={{ background: "#EDE7DC" }}>
        {/* Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(rgba(200,190,175,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,190,175,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />

        {/* Roads */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[30%] left-0 right-0 h-2 bg-white/90 rounded-sm" />
          <div className="absolute top-[65%] left-0 right-0 h-2 bg-white/90 rounded-sm" />
          <div className="absolute left-[35%] top-0 bottom-0 w-2 bg-white/90 rounded-sm" />
          <div className="absolute left-[70%] top-0 bottom-0 w-2 bg-white/90 rounded-sm" />
          <div className="absolute top-[15%] left-[10%] w-[60%] h-1 bg-white/70 rounded-sm" />
          <div className="absolute top-[48%] left-[20%] w-[50%] h-1 bg-white/70 rounded-sm" />
          <div className="absolute top-[82%] left-[5%] w-[70%] h-1 bg-white/70 rounded-sm" />
          <div className="absolute left-[15%] top-[10%] h-[40%] w-1 bg-white/70 rounded-sm" />
          <div className="absolute left-[52%] top-[20%] h-[50%] w-1 bg-white/70 rounded-sm" />
          <div className="absolute left-[85%] top-[30%] h-[40%] w-1 bg-white/70 rounded-sm" />
        </div>

        {/* District labels */}
        <div className="absolute left-[14%] top-[8%] text-[11px] text-[#A39585] font-medium pointer-events-none">도봉구</div>
        <div className="absolute left-[50%] top-[8%] text-[11px] text-[#A39585] font-medium pointer-events-none">노원구</div>
        <div className="absolute left-[14%] top-[55%] text-[11px] text-[#A39585] font-medium pointer-events-none">강북구</div>
        <div className="absolute left-[50%] top-[55%] text-[11px] text-[#A39585] font-medium pointer-events-none">성북구</div>
        <div className="absolute left-[78%] top-[38%] text-[11px] text-[#A39585] font-medium pointer-events-none">중랑구</div>

        {/* Markers */}
        {filtered.map((r, i) => {
          const pos = toPosition(r.lat, r.lng);
          return (
            <div key={r.id}
              className="absolute cursor-pointer z-10 hover:scale-110 hover:z-20 transition-transform"
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, animation: `markerDrop 0.4s ease-out ${i * 0.05}s both` }}
              onClick={() => setSelectedRestaurant(r === selectedRestaurant ? null : r)}>
              <div className="bg-white rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 relative"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
                <span className="text-base">{r.icon}</span>
                <span className="text-[11px] font-semibold truncate max-w-[80px]">{r.name}</span>
                <span className="text-[12px] font-bold text-white px-1.5 py-0.5 rounded-md min-w-[28px] text-center"
                  style={{ background: getScoreColor(r.score) }}>
                  {r.score}
                </span>
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0"
                  style={{ borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderTop: "6px solid white" }} />
              </div>
            </div>
          );
        })}

        {/* Selected Detail */}
        {selectedRestaurant && (
          <div className="absolute left-1/2 bottom-24 -translate-x-1/2 w-[300px] bg-white rounded-2xl overflow-hidden z-30 animate-[fadeInUp_0.2s_ease-out]"
            style={{ boxShadow: "0 8px 32px rgba(45,32,21,0.12)" }}>
            <div className="h-[100px] flex items-center justify-center text-5xl"
              style={{ background: "linear-gradient(135deg, #FFF3E8, #FFE0B2)" }}>
              {selectedRestaurant.icon}
            </div>
            <div className="p-4">
              <div className="text-base font-bold">{selectedRestaurant.name}</div>
              <div className="text-xs text-[#A39585] mt-1">📍 {selectedRestaurant.address}</div>
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {selectedRestaurant.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#FFF3E8] text-[#FF8C42]">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs text-[#6B5B4D]">혼밥 친화도</span>
                <div className="flex-1 h-2 bg-[#F0E6DB] rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-[#FF8C42]"
                    style={{ width: `${(selectedRestaurant.score / 5) * 100}%` }} />
                </div>
                <span className="text-[13px] font-bold text-[#FF8C42]">{selectedRestaurant.score}/5.0</span>
              </div>
              <div className="mt-2.5 text-[13px] font-semibold text-[#FF8C42]">💰 {selectedRestaurant.price}</div>
            </div>
            <button onClick={() => setSelectedRestaurant(null)}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-sm hover:bg-white">
              ✕
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 z-15">
          {filters.map((f) => (
            <button key={f.id} onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold flex items-center gap-1.5 transition-all ${
                activeFilter === f.id
                  ? "border-[#FF8C42] bg-[#FFF3E8] text-[#FF8C42]"
                  : "bg-white border-[#F0E6DB] hover:border-[#FF8C42]"
              }`}
              style={{ border: "1.5px solid", boxShadow: "0 2px 12px rgba(45,32,21,0.08)" }}>
              <span>{f.icon}</span> {f.label}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="absolute right-[350px] top-4 flex gap-2 z-15">
          {[
            { icon: "🔍", label: "검색", msg: "🔍 검색 기능 준비 중!" },
            { icon: "❤️", label: "찜", msg: "❤️ 찜 목록 준비 중!" },
            { icon: "📍", label: "위치", msg: "📍 현재 위치로 이동!" },
          ].map((c) => (
            <button key={c.label} onClick={() => onToast(c.msg)} title={c.label}
              className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg hover:bg-[#FFF3E8] transition"
              style={{ boxShadow: "0 2px 12px rgba(45,32,21,0.08)" }}>
              {c.icon}
            </button>
          ))}
        </div>

        {/* Judge */}
        {showJudge && (
          <JudgePanel restaurants={restaurants}
            onJudge={(name, approved) => onToast(approved ? `👍 "${name}" 인정 완료!` : `👎 "${name}" 평가 완료!`)}
            onClose={() => setShowJudge(false)} />
        )}
      </div>

      <style jsx global>{`
        @keyframes markerDrop {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateX(-50%) translateY(20px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
