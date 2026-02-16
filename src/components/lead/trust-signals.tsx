import { Gift, Clock, ShieldCheck, Lock } from "lucide-react";

const signals = [
  {
    icon: Gift,
    title: "완전 무료",
    description: "상담 비용 없이 전문 중개사의 맞춤 분석을 받아보세요.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Clock,
    title: "24시간 내 연락",
    description: "신청 후 24시간 이내에 담당 중개사가 연락드립니다.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "검증된 중개사",
    description: "자격증 확인, 경력 검증을 거친 전문 중개사만 매칭합니다.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Lock,
    title: "개인정보 보호",
    description: "입력하신 정보는 상담 목적으로만 사용되며 안전하게 관리됩니다.",
    color: "bg-violet-50 text-violet-600",
  },
];

export function TrustSignals() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
          안심 서비스
        </p>
        <h2 className="mt-1.5 text-lg font-bold text-gray-900">
          집값이 약속합니다
        </h2>
      </div>

      <div className="space-y-3">
        {signals.map((signal) => (
          <div
            key={signal.title}
            className="rounded-2xl border border-gray-200/60 bg-white p-4 transition-all hover:border-blue-200/60 hover:shadow-sm sm:p-5"
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${signal.color}`}
              >
                <signal.icon className="size-5" />
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-gray-900">
                  {signal.title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-gray-500">
                  {signal.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
