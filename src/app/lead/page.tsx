import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import { LeadForm } from "@/components/lead/lead-form";
import { TrustSignals } from "@/components/lead/trust-signals";

export const metadata: Metadata = {
  title: "무료 상담 신청 | 집값",
  description:
    "강남구 아파트 전문 중개사와 무료 상담을 신청하세요. 데이터 기반 맞춤 상담을 제공합니다.",
};

export default function LeadPage() {
  return (
    <div className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
            무료 상담
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            전문 중개사 상담 신청
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-[14px] leading-relaxed text-gray-500">
            관심 단지와 조건을 알려주시면, 검증된 전문 중개사가 맞춤 분석과 함께
            연락드립니다.
          </p>
        </div>

        <Separator className="my-8 sm:my-10" />

        {/* 2-column layout */}
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-200/60 bg-white p-5 sm:p-7">
              <h2 className="text-[15px] font-bold text-gray-900 sm:text-base">
                상담 정보 입력
              </h2>
              <p className="mt-1 text-[13px] text-gray-400">
                아래 양식을 작성해 주세요. 모든 상담은 무료입니다.
              </p>
              <div className="mt-5">
                <LeadForm />
              </div>
            </div>
          </div>

          {/* Right: Trust Signals */}
          <div className="lg:col-span-2">
            <TrustSignals />
          </div>
        </div>
      </div>
    </div>
  );
}
