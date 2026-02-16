"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/region/gangnam-gu", label: "강남구 아파트" },
  { href: "/compare/래미안대치팰리스-vs-아크로리버파크", label: "단지 비교" },
  { href: "/agents", label: "중개사 찾기" },
];

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[300px] pt-12">
        <SheetHeader className="px-2">
          <SheetTitle>
            <Link
              href="/"
              className="inline-flex items-center gap-2"
              onClick={() => onOpenChange(false)}
            >
              <Home className="size-5 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">
                집값
              </span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-2 pt-4">
          {navLinks.map((link) => (
            <SheetClose key={link.href} asChild>
              <Link
                href={link.href}
                className="rounded-lg px-4 py-3 text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
          <div className="mx-4 my-3 h-px bg-gray-100" />
          <SheetClose asChild>
            <Link href="/lead">
              <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                무료 상담 신청
              </Button>
            </Link>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
