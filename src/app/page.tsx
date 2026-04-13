"use client";

import { useState, useCallback, useEffect } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import MapView from "@/components/MapView";
import CommunityView from "@/components/CommunityView";
import ReportModal from "@/components/ReportModal";
import Toast from "@/components/Toast";
import { Restaurant, Post } from "@/lib/types";
import { fetchRestaurants, fetchPosts, submitReport } from "@/lib/api";
import { restaurants as mockRestaurants, posts as mockPosts, contributors } from "@/lib/mock-data";

type Tab = "map" | "community" | "deal";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("map");
  const [showReport, setShowReport] = useState(false);
  const [toast, setToast] = useState({ message: "", visible: false });
  const [restaurantList, setRestaurantList] = useState<Restaurant[]>(mockRestaurants);
  const [postList, setPostList] = useState<Post[]>(mockPosts);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  // 데이터 로드 (Supabase 연결 시 실제 데이터 사용)
  useEffect(() => {
    fetchRestaurants()
      .then(setRestaurantList)
      .catch(() => setRestaurantList(mockRestaurants));

    fetchPosts()
      .then((res) => setPostList(res.posts))
      .catch(() => setPostList(mockPosts));
  }, []);

  const handleTabChange = (tab: Tab) => {
    if (tab === "deal") {
      showToast("🔥 핫딜 탭 준비 중!");
      return;
    }
    setActiveTab(tab);
  };

  const handleReport = async (data: {
    name: string;
    category: string;
    icon: string;
    price: string;
    address: string;
    tags: string[];
    review?: string;
  }) => {
    try {
      await submitReport(data);
      setShowReport(false);
      showToast("✅ 제보가 접수되었어요! 혼밥 명당 추천에서 평가 후 등록됩니다.");
      // 목록 새로고침
      fetchRestaurants().then(setRestaurantList).catch(() => {});
    } catch {
      showToast("❌ 제보 접수에 실패했습니다. 다시 시도해 주세요.");
    }
  };

  return (
    <>
      <Header onReport={() => setShowReport(true)} />

      <main className="fixed top-[56px] bottom-0 left-0 right-0 overflow-hidden">
        <div className={activeTab === "map" ? "h-full flex" : "hidden"}>
          <MapView restaurants={restaurantList} onToast={showToast} />
        </div>
        <div className={activeTab === "community" ? "h-full flex" : "hidden"}>
          <CommunityView posts={postList} contributors={contributors} onToast={showToast} />
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      <ReportModal
        isOpen={showReport}
        onClose={() => setShowReport(false)}
        onSubmit={handleReport}
      />

      <Toast message={toast.message} isVisible={toast.visible} onHide={hideToast} />
    </>
  );
}
