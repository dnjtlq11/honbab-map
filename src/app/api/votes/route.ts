import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// POST: 식당 심판 투표하기
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { restaurant_id, vote_type } = body;

  if (!restaurant_id || !vote_type) {
    return NextResponse.json(
      { error: "restaurant_id와 vote_type이 필요합니다." },
      { status: 400 }
    );
  }

  // 간단한 익명 ID 생성 (실제 서비스에서는 IP 또는 쿠키 기반)
  const voter_id = `anon_${Date.now()}_${Math.random().toString(36).slice(2)}`;

  const { data, error } = await supabase.from("votes").insert({
    restaurant_id,
    voter_id,
    vote_type,
  }).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // 투표 수가 일정 이상이면 자동으로 승인/거절
  const { data: votes } = await supabase
    .from("votes")
    .select("vote_type")
    .eq("restaurant_id", restaurant_id);

  if (votes) {
    const upVotes = votes.filter((v) => v.vote_type === "up").length;
    const downVotes = votes.filter((v) => v.vote_type === "down").length;

    // 인정 3표 이상이면 승인
    if (upVotes >= 3) {
      await supabase
        .from("restaurants")
        .update({ status: "approved" })
        .eq("id", restaurant_id);
    }
    // 별로 3표 이상이면 거절
    if (downVotes >= 3) {
      await supabase
        .from("restaurants")
        .update({ status: "rejected" })
        .eq("id", restaurant_id);
    }
  }

  return NextResponse.json(data, { status: 201 });
}
