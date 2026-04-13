import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET: 식당 목록 가져오기
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const minScore = searchParams.get("minScore");
  const status = searchParams.get("status") || "approved";

  let query = supabase
    .from("restaurants")
    .select("*")
    .eq("status", status)
    .order("score", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category", category);
  }

  if (minScore) {
    query = query.gte("score", parseFloat(minScore));
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST: 새 식당 제보하기
export async function POST(request: NextRequest) {
  const body = await request.json();

  const { name, category, icon, price, address, lat, lng, tags, review } = body;

  if (!name || !category || !price || !address) {
    return NextResponse.json(
      { error: "필수 항목을 모두 입력해 주세요." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase.from("restaurants").insert({
    name,
    category,
    icon: icon || "🍚",
    price,
    address,
    lat: lat || 37.63,
    lng: lng || 127.05,
    tags: tags || [],
    review,
    score: 3.0, // 초기 점수
    status: "pending", // 심판대에서 검증 후 approved
  }).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
