"use client";

import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { SamplePriceStat } from "@/components/apt/sample-data";

interface PriceTrendChartProps {
  data: SamplePriceStat[];
}

function formatMonthLabel(month: string): string {
  const [, m] = month.split("-");
  return `${parseInt(m)}월`;
}

function formatPriceAxis(value: number): string {
  const eok = value / 10000;
  return `${eok.toFixed(0)}억`;
}

interface TooltipPayloadItem {
  dataKey: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const avg = payload.find((p) => p.dataKey === "avg");
  const min = payload.find((p) => p.dataKey === "min");
  const max = payload.find((p) => p.dataKey === "max");
  const count = payload.find((p) => p.dataKey === "count");

  const formatPrice = (val: number) => {
    const eok = Math.floor(val / 10000);
    const man = val % 10000;
    if (man === 0) return `${eok}억`;
    return `${eok}억 ${man.toLocaleString("ko-KR")}만`;
  };

  const [year, month] = (label ?? "").split("-");

  return (
    <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg">
      <p className="mb-2 text-[13px] font-semibold text-gray-700">
        {year}년 {parseInt(month)}월
      </p>
      <div className="space-y-1.5">
        {avg && (
          <div className="flex items-center justify-between gap-6">
            <span className="text-[12px] text-gray-500">평균</span>
            <span className="text-[13px] font-bold text-blue-600">
              {formatPrice(avg.value)}
            </span>
          </div>
        )}
        {max && (
          <div className="flex items-center justify-between gap-6">
            <span className="text-[12px] text-gray-500">최고</span>
            <span className="text-[13px] font-medium text-gray-700">
              {formatPrice(max.value)}
            </span>
          </div>
        )}
        {min && (
          <div className="flex items-center justify-between gap-6">
            <span className="text-[12px] text-gray-500">최저</span>
            <span className="text-[13px] font-medium text-gray-700">
              {formatPrice(min.value)}
            </span>
          </div>
        )}
        {count && (
          <div className="mt-1 border-t border-gray-100 pt-1.5">
            <div className="flex items-center justify-between gap-6">
              <span className="text-[12px] text-gray-500">거래량</span>
              <span className="text-[13px] font-medium text-gray-600">
                {count.value}건
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PriceTrendChart({ data }: PriceTrendChartProps) {
  return (
    <div className="h-[300px] sm:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f1f5f9"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tickFormatter={formatMonthLabel}
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tickFormatter={formatPriceAxis}
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            domain={["dataMin - 20000", "dataMax + 20000"]}
            dx={-4}
          />
          <Tooltip content={<CustomTooltip />} />

          {/* Min-Max range area */}
          <Area
            dataKey="min"
            stackId="range"
            fill="transparent"
            stroke="none"
          />
          <Area
            dataKey="max"
            stackId="range"
            fill="#dbeafe"
            fillOpacity={0.5}
            stroke="none"
          />

          {/* Volume bars */}
          <Bar
            dataKey="count"
            yAxisId="right"
            barSize={16}
            fill="#e2e8f0"
            radius={[3, 3, 0, 0]}
            opacity={0.7}
          />

          {/* Average price line */}
          <Line
            dataKey="avg"
            type="monotone"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: "#2563eb", strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 5, fill: "#2563eb", strokeWidth: 2, stroke: "#fff" }}
          />

          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${v}건`}
            width={40}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
