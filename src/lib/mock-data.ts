import { Restaurant, Post, Contributor } from "./types";

export const restaurants: Restaurant[] = [
  { id: 1, name: "혼밥대학", category: "honbab", icon: "🍚", score: 4.8, price: "6,000원", address: "서울 노원구 공릉로 123", lat: 37.625, lng: 127.075, tags: ["1인메뉴", "바좌석", "빠른식사"], createdAt: "04.09 17:30" },
  { id: 2, name: "고독한라멘", category: "honbab", icon: "🍜", score: 4.5, price: "9,000원", address: "서울 노원구 상계로 45", lat: 37.655, lng: 127.065, tags: ["바좌석", "조용함"], createdAt: "04.09 16:20" },
  { id: 3, name: "혼술포차", category: "honsul", icon: "🍺", score: 4.3, price: "12,000원", address: "서울 강북구 도봉로 78", lat: 37.635, lng: 127.030, tags: ["1인안주", "눈치안보임"], createdAt: "04.09 15:10" },
  { id: 4, name: "나홀로카페", category: "honcafe", icon: "☕", score: 4.7, price: "5,500원", address: "서울 성북구 정릉로 56", lat: 37.610, lng: 127.055, tags: ["콘센트", "와이파이", "조용함"], createdAt: "04.09 14:45" },
  { id: 5, name: "1인분식당", category: "honbab", icon: "🍚", score: 4.6, price: "7,500원", address: "서울 도봉구 방학로 90", lat: 37.665, lng: 127.040, tags: ["태블릿주문", "1인메뉴", "빠른식사"], createdAt: "04.09 13:30" },
  { id: 6, name: "솔로바", category: "honsul", icon: "🍺", score: 4.1, price: "15,000원", address: "서울 노원구 한글비석로 12", lat: 37.640, lng: 127.080, tags: ["바좌석", "눈치안보임"], createdAt: "04.09 12:50" },
  { id: 7, name: "혼자국밥", category: "honbab", icon: "🍚", score: 4.9, price: "7,000원", address: "서울 강북구 수유로 34", lat: 37.640, lng: 127.020, tags: ["빠른식사", "눈치안보임", "1인메뉴"], createdAt: "04.09 11:20" },
  { id: 8, name: "무인카페 24", category: "honcafe", icon: "☕", score: 4.4, price: "3,500원", address: "서울 중랑구 면목로 67", lat: 37.600, lng: 127.090, tags: ["콘센트", "와이파이", "24시간"], createdAt: "04.09 10:15" },
  { id: 9, name: "독서식당", category: "honbab", icon: "🍚", score: 4.2, price: "8,000원", address: "서울 성북구 보문로 23", lat: 37.595, lng: 127.045, tags: ["조용함", "1인메뉴"], createdAt: "04.08 22:40" },
  { id: 10, name: "심야식당", category: "honbab", icon: "🍜", score: 4.0, price: "9,500원", address: "서울 도봉구 우이천로 45", lat: 37.670, lng: 127.025, tags: ["눈치안보임", "심야영업"], createdAt: "04.08 21:30" },
  { id: 11, name: "포장마차", category: "honsul", icon: "🍺", score: 3.9, price: "10,000원", address: "서울 강북구 인수봉로 88", lat: 37.620, lng: 127.015, tags: ["1인안주", "분위기좋음"], createdAt: "04.08 20:10" },
  { id: 12, name: "혼카공존", category: "honcafe", icon: "☕", score: 4.6, price: "4,800원", address: "서울 노원구 동일로 177", lat: 37.615, lng: 127.070, tags: ["콘센트", "와이파이", "조용함", "넓은자리"], createdAt: "04.08 19:00" },
  { id: 13, name: "소바의정석", category: "honbab", icon: "🍜", score: 4.3, price: "11,000원", address: "서울 성북구 동소문로 99", lat: 37.605, lng: 127.050, tags: ["바좌석", "조용함"], createdAt: "04.08 18:20" },
  { id: 14, name: "육회본가", category: "honsul", icon: "🍺", score: 4.5, price: "18,000원", address: "서울 노원구 상계로 150", lat: 37.660, lng: 127.072, tags: ["1인세트", "눈치안보임"], createdAt: "04.08 17:15" },
  { id: 15, name: "컵밥천국", category: "honbab", icon: "🥡", score: 4.1, price: "5,000원", address: "서울 도봉구 도봉로 200", lat: 37.675, lng: 127.035, tags: ["빠른식사", "포장가능", "저렴함"], createdAt: "04.08 16:00" },
];

export const posts: Post[] = [
  { id: 1, title: "점심에 혼자 국밥 먹었는데 마음이 편해짐", author: "고독한라면627", category: "자유", tag: "free", comments: 12, likes: 45, timeAgo: "33분 전" },
  { id: 2, title: "혼술할 때 안주 가성비 좋은 곳 추천해요", author: "맥주한잔794", category: "혼술추천", tag: "review", comments: 8, likes: 23, timeAgo: "1시간 전" },
  { id: 3, title: "태블릿 주문 되는 식당이 혼밥 천국인 이유", author: "효율적인고양이", category: "꿀팁", tag: "tip", comments: 15, likes: 67, timeAgo: "2시간 전" },
  { id: 4, title: "직장인 점심 혼밥 루틴 공유합니다", author: "직장인참치218", category: "직장인", tag: "worker", comments: 6, likes: 31, timeAgo: "3시간 전" },
  { id: 5, title: "오늘 새로 발견한 혼밥 맛집 제보했어요!", author: "든든한오징어710", category: "자유", tag: "free", comments: 3, likes: 12, timeAgo: "3시간 전" },
  { id: 6, title: "혼카페 추천: 콘센트 있고 조용한 곳 모음", author: "카페인중독자", category: "꿀팁", tag: "tip", comments: 20, likes: 89, timeAgo: "4시간 전" },
  { id: 7, title: "학교 근처 5000원 이하 혼밥 식당 리스트", author: "배고픈대학생", category: "학생", tag: "student", comments: 25, likes: 102, timeAgo: "5시간 전" },
  { id: 8, title: "혼술하기 좋은 이자카야 후기", author: "소주한잔346", category: "혼술추천", tag: "review", comments: 7, likes: 28, timeAgo: "6시간 전" },
  { id: 9, title: "사장님이 혼자 온 거 편하게 해주시는 식당", author: "감동한참치", category: "혼밥후기", tag: "review", comments: 9, likes: 41, timeAgo: "7시간 전" },
  { id: 10, title: "월급 빠듯한데 혼밥으로 식비 절약 중", author: "알뜰한달력699", category: "자유", tag: "free", comments: 4, likes: 19, timeAgo: "8시간 전" },
];

export const contributors: Contributor[] = [
  { name: "고독한라면627", count: 23, spots: 15 },
  { name: "든든한오징어710", count: 19, spots: 8 },
  { name: "효율적인고양이", count: 15, spots: 6 },
  { name: "맥주한잔794", count: 12, spots: 5 },
  { name: "배고픈대학생", count: 10, spots: 4 },
  { name: "카페인중독자", count: 9, spots: 7 },
  { name: "직장인참치218", count: 8, spots: 3 },
  { name: "알뜰한달력699", count: 7, spots: 5 },
];
