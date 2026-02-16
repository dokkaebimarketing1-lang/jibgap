import { TrendingUp, GraduationCap, TrainFront } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricsCardsProps {
  momentum3m: number;
  schoolScore: number;
  stationPremium: number;
}

export function MetricsCards({
  momentum3m,
  schoolScore,
  stationPremium,
}: MetricsCardsProps) {
  const isPositiveMomentum = momentum3m >= 0;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {/* Momentum */}
      <Card className="rounded-2xl border-gray-100 py-5 shadow-none">
        <CardContent className="flex items-start gap-4">
          <div
            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
              isPositiveMomentum
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            <TrendingUp className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-gray-400">
              가격 모멘텀 (3개월)
            </p>
            <p
              className={`mt-0.5 text-xl font-bold ${
                isPositiveMomentum ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {isPositiveMomentum ? "+" : ""}
              {momentum3m.toFixed(1)}%
            </p>
            <p className="mt-1 text-[12px] text-gray-400">
              {isPositiveMomentum ? "상승 추세 지속 중" : "하락 추세 전환"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* School Score */}
      <Card className="rounded-2xl border-gray-100 py-5 shadow-none">
        <CardContent className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <GraduationCap className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-gray-400">학군 점수</p>
            <p className="mt-0.5 text-xl font-bold text-blue-600">
              {schoolScore}점
            </p>
            <p className="mt-1 text-[12px] text-gray-400">
              {schoolScore >= 90
                ? "최우수 학군"
                : schoolScore >= 70
                  ? "우수 학군"
                  : "일반 학군"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Station Premium */}
      <Card className="rounded-2xl border-gray-100 py-5 shadow-none">
        <CardContent className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <TrainFront className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-gray-400">
              역세권 프리미엄
            </p>
            <p className="mt-0.5 text-xl font-bold text-violet-600">
              +{stationPremium}%
            </p>
            <p className="mt-1 text-[12px] text-gray-400">
              {stationPremium >= 10
                ? "강한 역세권 프리미엄"
                : "보통 수준의 프리미엄"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
