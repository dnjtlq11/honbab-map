import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET: 특정 게시글의 댓글 가져오기
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const postId = searchParams.get("postId");

  if (!postId) {
    return NextResponse.json({ error: "postId가 필요합니다." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST: 댓글 작성
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { post_id, content, author } = body;

  if (!post_id || !content) {
    return NextResponse.json(
      { error: "post_id와 content가 필요합니다." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase.from("comments").insert({
    post_id,
    content,
    author: author || "익명",
  }).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
