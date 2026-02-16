import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ComparisonTable } from "@/components/compare/comparison-table";

type Props = {
  params: Promise<{ pair: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair } = await params;
  return {
    title: `단지 비교 | 집값`,
    description: `${decodeURIComponent(pair)} 아파트 단지 비교 분석 - 가격, 학군, 교통, 시세 추이를 나란히 비교하세요.`,
  };
}

export default async function ComparePage({ params }: Props) {
  const { pair } = await params;

  return (
    <div className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-[13px] text-gray-400">
          <Link
            href="/"
            className="transition-colors hover:text-gray-600"
          >
            홈
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="font-medium text-gray-700">단지 비교</span>
        </nav>

        {/* Page Header */}
        <div className="mt-4">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
            단지 비교
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            래미안대치팰리스 vs 아크로리버파크
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
            두 단지의 기본 정보, 가격, 주변 환경을 비교하여 최적의 선택을
            도와드립니다.
          </p>
        </div>

        <Separator className="my-6 sm:my-8" />

        {/* Comparison Table */}
        <ComparisonTable />

        {/* Lead CTA */}
        <div className="mt-10 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/80 to-blue-50/40 p-6 sm:mt-12 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-[15px] font-bold text-gray-900 sm:text-base">
                어떤 단지가 나에게 맞을까요?
              </h3>
              <p className="mt-1 text-[14px] text-gray-500">
                전문 중개사가 상황에 맞는 맞춤 분석을 제공해 드립니다.
              </p>
            </div>
            <Link href="/lead">
              <Button className="h-10 bg-blue-600 px-6 text-[14px] font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md">
                무료 상담 신청
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
