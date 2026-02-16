import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gray-900 py-16 sm:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse, #2563EB 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 0.5px, transparent 0.5px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            지금 바로 시작하세요
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
            강남구 아파트 시세가 궁금하신가요?
            <br className="hidden sm:block" />
            데이터로 확인하고, 전문 중개사와 상담하세요.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
            <Link href="/lead">
              <Button
                size="lg"
                className="h-12 w-full bg-blue-600 px-8 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-500 hover:shadow-xl sm:w-auto"
              >
                무료 상담 신청
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
            <Link href="/region/gangnam-gu">
              <Button
                size="lg"
                variant="outline"
                className="h-12 w-full border-gray-700 bg-transparent px-8 text-[15px] font-semibold text-gray-300 hover:border-gray-500 hover:bg-white/5 hover:text-white sm:w-auto"
              >
                강남구 아파트 보기
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
