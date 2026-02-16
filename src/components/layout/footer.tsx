import Link from "next/link";
import { Home } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = [
  { href: "/terms", label: "이용약관" },
  { href: "/privacy", label: "개인정보처리방침" },
  { href: "/contact", label: "문의하기" },
];

const siteLinks = [
  { href: "/region/gangnam-gu", label: "강남구 아파트" },
  { href: "/agents", label: "중개사 찾기" },
  { href: "/lead", label: "무료 상담 신청" },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >
              <div className="flex size-7 items-center justify-center rounded-md bg-blue-600">
                <Home className="size-3.5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                집값
              </span>
            </Link>
            <p className="max-w-xs text-[13px] leading-relaxed text-gray-500">
              강남구 아파트 실거래가 분석부터 전문 중개사 매칭까지,
              데이터 기반으로 더 나은 부동산 결정을 도와드립니다.
            </p>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900">
              서비스
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-gray-500 transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900">
              법적 고지
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-gray-500 transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-200/60" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} 집값. All rights reserved.
          </p>
          <p className="max-w-md text-[11px] leading-relaxed text-gray-400">
            본 사이트의 정보는 참고용이며, 실제 거래 시 반드시 전문가와
            상담하시기 바랍니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
