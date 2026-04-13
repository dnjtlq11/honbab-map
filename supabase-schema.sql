-- ============================================
-- 혼밥맵 데이터베이스 스키마
-- Supabase SQL Editor에 복사해서 실행하세요
-- ============================================

-- 1. 식당 테이블
CREATE TABLE restaurants (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('honbab', 'honsul', 'honcafe')),
  icon TEXT NOT NULL DEFAULT '🍚',
  score NUMERIC(2,1) NOT NULL DEFAULT 0.0,
  price TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  tags TEXT[] DEFAULT '{}',
  vote_up INTEGER DEFAULT 0,
  vote_down INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 커뮤니티 게시글 테이블
CREATE TABLE posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  author TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '자유',
  tag TEXT NOT NULL DEFAULT 'free' CHECK (tag IN ('free', 'tip', 'review', 'worker', 'student')),
  comments_count INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. 댓글 테이블
CREATE TABLE comments (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. 투표 기록 테이블 (중복 투표 방지)
CREATE TABLE votes (
  id BIGSERIAL PRIMARY KEY,
  restaurant_id BIGINT REFERENCES restaurants(id) ON DELETE CASCADE,
  voter_id TEXT NOT NULL,
  vote_type TEXT NOT NULL CHECK (vote_type IN ('up', 'down')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(restaurant_id, voter_id)
);

-- 5. 좋아요 기록 테이블
CREATE TABLE post_likes (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE,
  liker_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, liker_id)
);

-- ============================================
-- Row Level Security (RLS) 설정
-- 누구나 읽을 수 있고, 쓸 수도 있게 (익명 서비스)
-- ============================================

ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;

-- 읽기: 모두 허용
CREATE POLICY "restaurants_select" ON restaurants FOR SELECT USING (true);
CREATE POLICY "posts_select" ON posts FOR SELECT USING (true);
CREATE POLICY "comments_select" ON comments FOR SELECT USING (true);

-- 쓰기: anon 키로 허용 (익명 제보)
CREATE POLICY "restaurants_insert" ON restaurants FOR INSERT WITH CHECK (true);
CREATE POLICY "posts_insert" ON posts FOR INSERT WITH CHECK (true);
CREATE POLICY "comments_insert" ON comments FOR INSERT WITH CHECK (true);
CREATE POLICY "votes_insert" ON votes FOR INSERT WITH CHECK (true);
CREATE POLICY "votes_select" ON votes FOR SELECT USING (true);
CREATE POLICY "post_likes_insert" ON post_likes FOR INSERT WITH CHECK (true);
CREATE POLICY "post_likes_select" ON post_likes FOR SELECT USING (true);

-- 식당 투표 시 score 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_restaurant_score()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE restaurants SET
    vote_up = (SELECT COUNT(*) FROM votes WHERE restaurant_id = NEW.restaurant_id AND vote_type = 'up'),
    vote_down = (SELECT COUNT(*) FROM votes WHERE restaurant_id = NEW.restaurant_id AND vote_type = 'down'),
    score = LEAST(5.0, GREATEST(0.0,
      3.0 + (
        (SELECT COUNT(*) FROM votes WHERE restaurant_id = NEW.restaurant_id AND vote_type = 'up') -
        (SELECT COUNT(*) FROM votes WHERE restaurant_id = NEW.restaurant_id AND vote_type = 'down')
      ) * 0.2
    ))
  WHERE id = NEW.restaurant_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_vote_insert
  AFTER INSERT ON votes
  FOR EACH ROW EXECUTE FUNCTION update_restaurant_score();

-- 댓글 수 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_comments_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE posts SET comments_count = (
    SELECT COUNT(*) FROM comments WHERE post_id = NEW.post_id
  ) WHERE id = NEW.post_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_comment_insert
  AFTER INSERT ON comments
  FOR EACH ROW EXECUTE FUNCTION update_comments_count();

-- ============================================
-- 초기 샘플 데이터 (선택사항)
-- ============================================

INSERT INTO restaurants (name, category, icon, score, price, address, lat, lng, tags, status) VALUES
  ('혼밥대학', 'honbab', '🍚', 4.8, '6,000원', '서울 노원구 공릉로 123', 37.625, 127.075, ARRAY['1인메뉴','바좌석','빠른식사'], 'approved'),
  ('고독한라멘', 'honbab', '🍜', 4.5, '9,000원', '서울 노원구 상계로 45', 37.655, 127.065, ARRAY['바좌석','조용함'], 'approved'),
  ('혼술포차', 'honsul', '🍺', 4.3, '12,000원', '서울 강북구 도봉로 78', 37.635, 127.030, ARRAY['1인안주','눈치안보임'], 'approved'),
  ('나홀로카페', 'honcafe', '☕', 4.7, '5,500원', '서울 성북구 정릉로 56', 37.610, 127.055, ARRAY['콘센트','와이파이','조용함'], 'approved'),
  ('1인분식당', 'honbab', '🍚', 4.6, '7,500원', '서울 도봉구 방학로 90', 37.665, 127.040, ARRAY['태블릿주문','1인메뉴','빠른식사'], 'approved'),
  ('혼자국밥', 'honbab', '🍚', 4.9, '7,000원', '서울 강북구 수유로 34', 37.640, 127.020, ARRAY['빠른식사','눈치안보임','1인메뉴'], 'approved'),
  ('무인카페 24', 'honcafe', '☕', 4.4, '3,500원', '서울 중랑구 면목로 67', 37.600, 127.090, ARRAY['콘센트','와이파이','24시간'], 'approved');

INSERT INTO posts (title, author, category, tag, comments_count, likes_count) VALUES
  ('점심에 혼자 국밥 먹었는데 마음이 편해짐', '고독한라면627', '자유', 'free', 12, 45),
  ('혼술할 때 안주 가성비 좋은 곳 추천해요', '맥주한잔794', '혼술추천', 'review', 8, 23),
  ('태블릿 주문 되는 식당이 혼밥 천국인 이유', '효율적인고양이', '꿀팁', 'tip', 15, 67),
  ('직장인 점심 혼밥 루틴 공유합니다', '직장인참치218', '직장인', 'worker', 6, 31),
  ('혼카페 추천: 콘센트 있고 조용한 곳 모음', '카페인중독자', '꿀팁', 'tip', 20, 89);
