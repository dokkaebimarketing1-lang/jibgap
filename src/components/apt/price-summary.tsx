import { formatPriceShort, formatNumber } from "@/lib/format";

interface PriceSummaryProps {
  currentPrice: number;
  highestPrice: number;
  lowestPrice: number;
  annualTxCount: number;
}

const items = [
  {
    key: "current" as const,
    label: "현재 시세",
    sublabel: "최근 거래 기준",
    colorClass: "border-l-blue-500 bg-blue-50/40",
    valueClass: "text-blue-700",
  },
  {
    key: "highest" as const,
    label: "최고가",
    sublabel: "역대 최고 거래가",
    colorClass: "border-l-red-400 bg-red-50/40",
    valueClass: "text-red-600",
  },
  {
    key: "lowest" as const,
    label: "최저가",
    sublabel: "최근 12개월 기준",
    colorClass: "border-l-emerald-400 bg-emerald-50/40",
    valueClass: "text-emerald-600",
  },
  {
    key: "count" as const,
    label: "연간 거래",
    sublabel: "최근 12개월 누적",
    colorClass: "border-l-amber-400 bg-amber-50/40",
    valueClass: "text-amber-700",
  },
];

export function PriceSummary({
  currentPrice,
  highestPrice,
  lowestPrice,
  annualTxCount,
}: PriceSummaryProps) {
  const values: Record<string, string> = {
    current: formatPriceShort(currentPrice),
    highest: formatPriceShort(highestPrice),
    lowest: formatPriceShort(lowestPrice),
    count: `${formatNumber(annualTxCount)}건`,
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.key}
          className={`rounded-xl border-l-4 px-5 py-4 ${item.colorClass}`}
        >
          <p className="text-[12px] font-medium text-gray-500">{item.label}</p>
          <p className={`mt-1 text-2xl font-bold ${item.valueClass}`}>
            {values[item.key]}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">{item.sublabel}</p>
        </div>
      ))}
    </div>
  );
}
