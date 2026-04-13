"use client";

import { useState } from "react";

interface ReportData {
  name: string;
  category: string;
  icon: string;
  price: string;
  address: string;
  tags: string[];
  review?: string;
}

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ReportData) => void;
}

const categoryOptions = [
  { value: "honbab", icon: "🍚", label: "혼밥 (일반 식사)" },
  { value: "honsul", icon: "🍺", label: "혼술 (술집/바)" },
  { value: "honcafe", icon: "☕", label: "혼카페 (카페)" },
];

const friendlyTags = [
  "🪑 바 좌석 있음",
  "📱 태블릿 주문",
  "🍽️ 1인 메뉴",
  "😌 눈치 안 보임",
  "⚡ 빠른 식사",
  "🔇 조용한 분위기",
  "🔌 콘센트 있음",
  "📶 와이파이",
];

export default function ReportModal({ isOpen, onClose, onSubmit }: ReportModalProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [review, setReview] = useState("");

  if (!isOpen) return null;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    if (!name || !address || !category) return;
    const cat = categoryOptions.find((c) => c.value === category);
    onSubmit({
      name,
      category,
      icon: cat?.icon || "🍚",
      price: price || "미정",
      address,
      tags: selectedTags.map((t) => t.replace(/^[^\s]+\s/, "")), // 이모지 제거
      review: review || undefined,
    });
    // Reset form
    setName(""); setAddress(""); setCategory(""); setPrice("");
    setSelectedTags([]); setReview("");
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.4)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-[20px] w-[480px] max-h-[85vh] overflow-y-auto"
        style={{ boxShadow: "0 8px 32px rgba(45,32,21,0.12)" }}>
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#F0E6DB] flex items-center justify-between">
          <h2 className="text-lg font-bold">🍚 혼밥 맛집 제보하기</h2>
          <button onClick={onClose} className="text-xl text-[#A39585] hover:text-[#6B5B4D]">✕</button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">식당 이름 *</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-[1.5px] border-[#F0E6DB] rounded-[10px] text-sm bg-[#FFFBF7] focus:border-[#FF8C42] focus:bg-white outline-none transition"
              placeholder="예: 김밥천국 강남점" />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">주소 *</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 border-[1.5px] border-[#F0E6DB] rounded-[10px] text-sm bg-[#FFFBF7] focus:border-[#FF8C42] focus:bg-white outline-none transition"
              placeholder="도로명 또는 지번 주소를 입력해 주세요" />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">카테고리 *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border-[1.5px] border-[#F0E6DB] rounded-[10px] text-sm bg-[#FFFBF7] focus:border-[#FF8C42] outline-none appearance-none cursor-pointer"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23A39585' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center" }}>
              <option value="">선택해 주세요</option>
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.icon} {opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">1인 메뉴 가격대</label>
            <input value={price} onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-3 border-[1.5px] border-[#F0E6DB] rounded-[10px] text-sm bg-[#FFFBF7] focus:border-[#FF8C42] focus:bg-white outline-none transition"
              placeholder="예: 8,000원" />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">혼밥 친화 포인트</label>
            <div className="flex flex-wrap gap-2">
              {friendlyTags.map((tag) => (
                <button key={tag} onClick={() => toggleTag(tag)}
                  className={`px-3.5 py-2 rounded-[10px] text-[13px] font-medium border-[1.5px] transition-all ${
                    selectedTags.includes(tag)
                      ? "border-[#FF8C42] bg-[#FFF3E8] text-[#FF8C42]"
                      : "border-[#F0E6DB] hover:border-[#FF8C42] hover:bg-[#FFF3E8]"
                  }`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#6B5B4D] mb-2">한줄 후기 (선택)</label>
            <textarea value={review} onChange={(e) => setReview(e.target.value)}
              className="w-full px-4 py-3 border-[1.5px] border-[#F0E6DB] rounded-[10px] text-sm bg-[#FFFBF7] focus:border-[#FF8C42] focus:bg-white outline-none resize-y min-h-[80px] transition"
              placeholder="혼자 가본 후기를 간단히 남겨주세요" />
          </div>

          <button onClick={handleSubmit}
            disabled={!name || !address || !category}
            className="w-full py-3.5 rounded-[10px] text-[15px] font-bold text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(135deg, #FF8C42, #FFB347)" }}>
            제보하기
          </button>
        </div>
      </div>
    </div>
  );
}
