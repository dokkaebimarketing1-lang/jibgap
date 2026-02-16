import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AgentCard } from "@/components/agents/agent-card";

export const metadata: Metadata = {
  title: "중개사 찾기 | 집값",
  description:
    "검증된 강남구 전문 중개사를 찾아보세요. 자격증 확인, 응답 SLA, 성과 기반 평가로 신뢰할 수 있는 중개사를 연결해 드립니다.",
};

const agents = [
  {
    name: "김영수",
    officeName: "대치 부동산 공인중개사사무소",
    dongArea: "대치동",
    experience: 15,
    specialties: ["재건축", "학군 분석", "투자 컨설팅"],
  },
  {
    name: "이미정",
    officeName: "반포 에셋 공인중개사사무소",
    dongArea: "반포동",
    experience: 12,
    specialties: ["신축 아파트", "전세 분석", "실거주 상담"],
  },
  {
    name: "박준혁",
    officeName: "도곡 프라임 공인중개사사무소",
    dongArea: "도곡동",
    experience: 18,
    specialties: ["고가 매물", "법인 매매", "세무 상담"],
  },
  {
    name: "최수연",
    officeName: "청담 리빙 공인중개사사무소",
    dongArea: "청담동",
    experience: 10,
    specialties: ["주거 이전", "인테리어", "생활 인프라"],
  },
  {
    name: "정태현",
    officeName: "개포 한솔 공인중개사사무소",
    dongArea: "개포동",
    experience: 20,
    specialties: ["재건축", "조합 분석", "장기 투자"],
  },
  {
    name: "한서윤",
    officeName: "삼성 센트럴 공인중개사사무소",
    dongArea: "삼성동",
    experience: 8,
    specialties: ["신혼부부", "생애첫주택", "자금 계획"],
  },
];

export default function AgentsPage() {
  return (
    <div className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
            전문 중개사
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            강남구 전문 중개사
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
            자격증 확인과 경력 검증을 거친 강남구 전문 중개사를 만나보세요.
          </p>
        </div>

        <Separator className="my-6 sm:my-8" />

        {/* Agent Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {agents.map((agent) => (
            <AgentCard key={agent.name} {...agent} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 rounded-2xl border border-gray-200/60 bg-gradient-to-r from-gray-50 to-gray-50/50 p-6 text-center sm:mt-12 sm:p-8">
          <h3 className="text-[15px] font-bold text-gray-900 sm:text-base">
            중개사이신가요?
          </h3>
          <p className="mt-1.5 text-[14px] text-gray-500">
            집값 플랫폼에 등록하고 검증된 고객과 만나보세요.
          </p>
          <div className="mt-5">
            <Link href="/lead">
              <Button
                variant="outline"
                className="h-10 border-gray-300 px-6 text-[14px] font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-white"
              >
                중개사 등록 문의
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
