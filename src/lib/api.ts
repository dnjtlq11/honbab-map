import { Restaurant, Post } from "./types";

const USE_MOCK = !process.env.NEXT_PUBLIC_SUPABASE_URL;

// ===== 식당 API =====

export async function fetchRestaurants(category?: string, minScore?: number): Promise<Restaurant[]> {
  if (USE_MOCK) {
    const { restaurants } = await import("./mock-data");
    let result = restaurants;
    if (category && category !== "all") result = result.filter(r => r.category === category);
    if (minScore) result = result.filter(r => r.score >= minScore);
    return result;
  }

  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (minScore) params.set("minScore", String(minScore));

  const res = await fetch(`/api/restaurants?${params}`);
  if (!res.ok) throw new Error("식당 목록을 불러오지 못했습니다.");
  return res.json();
}

export async function fetchPendingRestaurants(): Promise<Restaurant[]> {
  if (USE_MOCK) {
    const { restaurants } = await import("./mock-data");
    return restaurants.slice(0, 6);
  }

  const res = await fetch("/api/restaurants?status=pending");
  if (!res.ok) throw new Error("심판대 목록을 불러오지 못했습니다.");
  return res.json();
}

export async function submitReport(data: {
  name: string;
  category: string;
  icon: string;
  price: string;
  address: string;
  tags: string[];
  review?: string;
}): Promise<Restaurant> {
  if (USE_MOCK) {
    return { id: 999, ...data, score: 3.0, lat: 37.63, lng: 127.05, createdAt: "방금 전" } as Restaurant;
  }

  const res = await fetch("/api/restaurants", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("제보 접수에 실패했습니다.");
  return res.json();
}

export async function voteRestaurant(restaurantId: number, voteType: "up" | "down"): Promise<void> {
  if (USE_MOCK) return;

  const res = await fetch("/api/votes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ restaurant_id: restaurantId, vote_type: voteType }),
  });
  if (!res.ok) throw new Error("투표에 실패했습니다.");
}

// ===== 게시글 API =====

export async function fetchPosts(category?: string): Promise<{ posts: Post[]; total: number }> {
  if (USE_MOCK) {
    const { posts } = await import("./mock-data");
    const filtered = category && category !== "전체"
      ? posts.filter(p => p.category === category)
      : posts;
    return { posts: filtered, total: filtered.length };
  }

  const params = new URLSearchParams();
  if (category) params.set("category", category);

  const res = await fetch(`/api/posts?${params}`);
  if (!res.ok) throw new Error("게시글을 불러오지 못했습니다.");
  return res.json();
}

export async function createPost(data: {
  title: string;
  content?: string;
  category: string;
  tag: string;
}): Promise<Post> {
  if (USE_MOCK) {
    return { id: 999, ...data, author: "테스트유저", comments: 0, likes: 0, timeAgo: "방금 전" } as Post;
  }

  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("글 작성에 실패했습니다.");
  return res.json();
}
