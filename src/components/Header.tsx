"use client";

interface HeaderProps {
  onReport: () => void;
}

export default function Header({ onReport }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 py-3 flex items-center justify-between"
      style={{ background: "linear-gradient(135deg, #FF8C42, #FFB347)", boxShadow: "0 2px 16px rgba(255,140,66,0.3)" }}>
      <div>
        <div className="text-[22px] font-extrabold text-white tracking-tight">🍚 혼밥맵</div>
        <div className="text-[11px] text-white/85 font-medium">혼자 먹기 편한 곳</div>
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 rounded-full text-[13px] font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
          style={{ background: "rgba(255,255,255,0.2)" }}>
          ☕ 후원하기
        </button>
        <button onClick={onReport}
          className="px-4 py-2 rounded-full text-[13px] font-semibold bg-white transition-all hover:shadow-lg"
          style={{ color: "#FF8C42" }}>
          + 제보하기
        </button>
      </div>
    </header>
  );
}
