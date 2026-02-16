import Link from "next/link";
import { ArrowRight, Phone, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LeadCtaProps {
  complexName: string;
}

export function LeadCta({ complexName }: LeadCtaProps) {
  return (
    <div className="rounded-2xl bg-blue-50 px-6 py-8 sm:px-10 sm:py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
          이 단지에 관심이 있으신가요?
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-gray-600">
          {complexName}의 매물 정보, 시세 상담, 매수/매도 전략까지
          <br className="hidden sm:block" />
          검증된 전문 중개사가 무료로 상담해 드립니다.
        </p>

        <div className="mt-6">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-xl bg-blue-600 px-8 text-[15px] font-semibold text-white hover:bg-blue-700"
          >
            <Link href="/lead">
              무료 상담 신청하기
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
            <ShieldCheck className="size-4 text-blue-500" />
            <span>무료</span>
          </div>
          <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
            <Clock className="size-4 text-blue-500" />
            <span>24시간 내 연락</span>
          </div>
          <div className="flex items-center gap-1.5 text-[13px] text-gray-500">
            <Phone className="size-4 text-blue-500" />
            <span>검증된 중개사</span>
          </div>
        </div>
      </div>
    </div>
  );
}
