import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// 랜덤 닉네임 생성
const adjectives = ["고독한", "배고픈", "든든한", "알뜰한", "효율적인", "행복한", "매콤한", "바삭한", "촉촉한", "따뜻한"];
const animals = ["라면", "참치", "고양이", "오징어", "달력", "대학생", "감자", "치킨", "떡볶이", "김밥"];

function generateNickname() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const animal = animals[Math.floor(Math.random() * animals.length)];
  const num = Math.floor(Math.random() * 900) + 100;
  return `${adj}${animal}${num}`;
}

// GET: 게시글 목록 가져오기
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = (page - 1) * limit;

  let query = supabase
    .from("posts")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (category && category !== "전체") {
    query = query.eq("category", category);
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ posts: data, total: count });
}

// POST: 새 게시글 작성
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, content, category, tag } = body;

  if (!title) {
    return NextResponse.json(
      { error: "제목을 입력해 주세요." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase.from("posts").insert({
    title,
    content: content || "",
    author: generateNickname(),
    category: category || "자유",
    tag: tag || "free",
  }).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
