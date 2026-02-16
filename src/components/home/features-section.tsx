import {
  BarChart3,
  GitCompareArrows,
  UserCheck,
  Database,
  Brain,
  ShieldCheck,
  Gift,
} from "lucide-react";

/* ── Section 2: How It Works (3 steps) ── */
const steps = [
  {
    step: "01",
    icon: BarChart3,
    title: "데이터 분석",
    description:
      "공공 데이터 기반 실거래가, 시세 추이, 학군, 교통 분석",
  },
  {
    step: "02",
    icon: GitCompareArrows,
    title: "비교 & 결정",
    description:
      "관심 단지를 나란히 비교하고, 데이터로 판단하세요",
  },
  {
    step: "03",
    icon: UserCheck,
    title: "전문가 연결",
    description:
      "검증된 강남구 전문 중개사가 맞춤 상담을 도와드립니다",
  },
];

/* ── Section 4: Why Choose Us (4 features) ── */
const whyFeatures = [
  {
    icon: Database,
    title: "공공 데이터 기반",
    description: "국토부 실거래가 API 기반, 정확한 데이터",
  },
  {
    icon: Brain,
    title: "AI 분석 지표",
    description: "가격 모멘텀, 학군 점수, 역세권 프리미엄",
  },
  {
    icon: ShieldCheck,
    title: "검증된 중개사",
    description: "자격증 확인, 응답 SLA, 성과 기반 평가",
  },
  {
    icon: Gift,
    title: "무료 서비스",
    description: "소비자는 항상 무료, 중개사가 비용 부담",
  },
];

export function FeaturesSection() {
  return (
    <>
      {/* ── How It Works ── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              이용 방법
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              세 단계로 시작하세요
            </h2>
          </div>

          {/* Steps */}
          <div className="mt-12 grid gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.step}
                className="group relative rounded-2xl border border-gray-100 bg-gray-50/50 p-6 transition-all hover:border-blue-100 hover:bg-blue-50/30 sm:p-8"
              >
                {/* Step number */}
                <span className="text-[13px] font-bold text-blue-600/50">
                  {item.step}
                </span>

                {/* Icon */}
                <div className="mt-4 flex size-12 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-600/15 transition-transform group-hover:scale-105">
                  <item.icon className="size-5 text-white" />
                </div>

                {/* Text */}
                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              차별점
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              왜 집값인가요?
            </h2>
          </div>

          {/* Feature grid */}
          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6">
            {whyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:border-blue-100 hover:shadow-md sm:p-6"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition-colors group-hover:bg-blue-100">
                  <feature.icon className="size-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
