"use client";

import { formatPrice, formatArea, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SampleTransaction } from "@/components/apt/sample-data";

interface TransactionsTableProps {
  transactions: SampleTransaction[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50/80 hover:bg-gray-50/80">
            <TableHead className="pl-5 text-[12px] font-semibold text-gray-500">
              계약일
            </TableHead>
            <TableHead className="text-[12px] font-semibold text-gray-500">
              층
            </TableHead>
            <TableHead className="text-[12px] font-semibold text-gray-500">
              전용면적
            </TableHead>
            <TableHead className="pr-5 text-right text-[12px] font-semibold text-gray-500">
              거래금액
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.id} className="group">
              <TableCell className="pl-5 text-[13px] text-gray-600">
                {formatDate(tx.date)}
              </TableCell>
              <TableCell className="text-[13px] text-gray-600">
                {tx.floor}층
              </TableCell>
              <TableCell className="text-[13px] text-gray-600">
                {formatArea(tx.areaSqm)}
              </TableCell>
              <TableCell className="pr-5 text-right">
                <div className="flex items-center justify-end gap-2">
                  <span className="text-[14px] font-bold text-gray-900">
                    {formatPrice(tx.price)}
                  </span>
                  {tx.isHighest && (
                    <Badge className="border-red-200 bg-red-50 text-[10px] text-red-600">
                      신고가
                    </Badge>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
