export type Category = "honbab" | "honsul" | "honcafe";

export interface Restaurant {
  id: number;
  name: string;
  category: Category;
  icon: string;
  score: number;
  price: string;
  address: string;
  lat: number;
  lng: number;
  tags: string[];
  createdAt: string;
}

export interface Post {
  id: number;
  title: string;
  author: string;
  category: string;
  tag: "free" | "tip" | "review" | "worker" | "student";
  comments: number;
  likes: number;
  timeAgo: string;
}

export interface Contributor {
  name: string;
  count: number;
  spots: number;
}
