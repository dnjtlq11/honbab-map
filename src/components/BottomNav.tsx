"use client";

type Tab = "map" | "community" | "deal";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; icon: string; label: string }[] = [
  { id: "map", icon: "🗺️", label: "맵" },
  { id: "community", icon: "💬", label: "혼밥라운지" },
  { id: "deal", icon: "🔥", label: "핫딜" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex gap-1 bg-white p-1.5 rounded-full"
      style={{ boxShadow: "0 8px 32px rgba(45,32,21,0.12)" }}>
      {tabs.map((tab) => (
        <button key={tab.id} onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            activeTab === tab.id
              ? "text-white"
              : "text-[#A39585] hover:bg-[#FFF3E8] hover:text-[#FF8C42]"
          }`}
          style={activeTab === tab.id ? { background: "#FF8C42" } : {}}>
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
