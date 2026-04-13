"use client";

import { useState } from "react";
import { Post, Contributor } from "@/lib/types";

interface CommunityViewProps {
  posts: Post[];
  contributors: Contributor[];
  onToast: (msg: string) => void;
}

const categories = ["전체", "자유", "혼밥후기", "혼술추천", "꿀팁", "직장인", "학생"];

const tagColors: Record<string, { bg: string; text: string }> = {
  free: { bg: "#FFF3E0", text: "#FF8F00" },
  tip: { bg: "#E8F5E9", text: "#388E3C" },
  review: { bg: "#E3F2FD", text: "#1565C0" },
  worker: { bg: "#F3E5F5", text: "#7B1FA2" },
  student: { bg: "#FFF8E1", text: "#F57F17" },
};

export default function CommunityView({ posts, contributors, onToast }: CommunityViewProps) {
  const [activeCat, setActiveCat] = useState("전체");

  const filteredPosts = activeCat === "전체"
    ? posts
    : posts.filter((p) => p.category === activeCat);

  return (
    <div className="flex w-full h-full overflow-hidden bg-[#FFFBF7]">
      {/* Sidebar */}
      <div className="w-[260px] bg-white border-r border-[#F0E6DB] p-4 overflow-y-auto flex-shrink-0">
        <div className="text-sm font-bold flex items-center gap-1.5">🏅 기여랭킹</div>
        <div className="text-[11px] text-[#A39585] mb-3">TOP 10 · 최근 30일</div>
        {contributors.map((c, i) => (
          <div key={c.name} className="flex items-center gap-2.5 py-2 border-b border-[#F0E6DB]">
            <span className="text-[13px] font-extrabold text-[#FF8C42] min-w-[20px]">#{i + 1}</span>
            <span className="text-[13px] font-semibold flex-1 truncate">{c.name}</span>
            <span className="text-[11px] font-bold text-[#FF8C42] bg-[#FFF3E8] px-2 py-0.5 rounded-lg">
              기여 {c.count}
            </span>
          </div>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#F0E6DB] flex items-center justify-between">
          <h2 className="text-xl font-bold">혼밥 라운지</h2>
          <button onClick={() => onToast("✏️ 글쓰기 기능 준비 중!")}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition hover:shadow-lg"
            style={{ background: "#FF8C42" }}>
            ✏️ 글쓰기
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 px-6 py-3 bg-white border-b border-[#F0E6DB] overflow-x-auto">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCat(cat)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                activeCat === cat
                  ? "bg-[#FF8C42] text-white"
                  : "bg-[#FFFBF7] text-[#6B5B4D] hover:bg-[#FFF3E8] hover:text-[#FF8C42]"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="flex-1 overflow-y-auto px-6 py-2">
          {filteredPosts.map((p) => {
            const colors = tagColors[p.tag] || tagColors.free;
            return (
              <div key={p.id}
                className="bg-white rounded-[10px] px-5 py-4 mb-2 cursor-pointer border border-[#F0E6DB] transition-all hover:border-[#FF8C42] hover:shadow-md"
                onClick={() => onToast("📄 게시글 상세 보기 준비 중!")}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[15px] font-semibold flex-1 truncate">{p.title}</span>
                  <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold shrink-0"
                    style={{ background: colors.bg, color: colors.text }}>
                    {p.category}
                  </span>
                </div>
                <div className="text-xs text-[#A39585] mt-1.5">
                  {p.author} · 💬 {p.comments} · ❤️ {p.likes} · {p.timeAgo}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
