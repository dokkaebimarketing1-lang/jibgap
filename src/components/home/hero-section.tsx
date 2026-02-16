import Link from "next/link";
import { ArrowRight, BarChart3, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Building2, value: "35개", label: "단지 분석 중" },
  { icon: BarChart3, value: "500건+", label: "실거래가 데이터" },
  { icon: Users, value: "10명", label: "전문 중개사" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background - subtle gradient with geometric pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {/* Primary gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-white to-white" />

        {/* Subtle radial accents */}
        <div
          className="absolute left-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-[-10%] right-[-5%] h-[400px] w-[400px] rounded-full opacity-[0.05]"
          style={{
            background:
              "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          }}
        />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #cbd5e1 0.5px, transparent 0.5px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="flex flex-col items-center pb-12 pt-20 text-center sm:pb-16 sm:pt-28 lg:pt-32">
          {/* Eyebrow badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-[13px] font-medium text-blue-700">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-blue-600" />
            </span>
            강남구 부동산 데이터 분석 플랫폼
          </div>

          {/* Headline */}
          <h1 className="max-w-3xl text-[2rem] font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            강남구 아파트,
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              데이터로 똑똑하게
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-500 sm:mt-6 sm:text-lg">
            실거래가 분석부터 전문 중개사 매칭까지,
            <br className="hidden sm:block" />
            집값이 도와드립니다
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link href="/region/gangnam-gu">
              <Button
                size="lg"
                className="h-12 w-full bg-blue-600 px-7 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25 sm:w-auto"
              >
                강남구 아파트 보기
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
            <Link href="/lead">
              <Button
                size="lg"
                variant="outline"
                className="h-12 w-full border-gray-200 px-7 text-[15px] font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50 sm:w-auto"
              >
                무료 상담 신청
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative mx-auto mb-16 max-w-2xl sm:mb-20">
          <div className="rounded-2xl border border-gray-100 bg-white/80 px-2 py-4 shadow-sm backdrop-blur-sm sm:px-4 sm:py-5">
            <div className="grid grid-cols-3 divide-x divide-gray-100">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-1 px-2 sm:flex-row sm:justify-center sm:gap-3 sm:px-4"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 sm:size-10">
                    <stat.icon className="size-4 text-blue-600 sm:size-5" />
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-base font-bold text-gray-900 sm:text-lg">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-gray-500 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
