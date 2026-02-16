"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const complexOptions = [
  "래미안대치팰리스",
  "타워팰리스",
  "아크로리버파크",
  "은마아파트",
  "도곡렉슬",
  "개포자이프레지던스",
  "삼성래미안",
  "반포자이",
  "대치아이파크",
  "청담자이",
  "압구정현대",
  "개포주공1단지",
];

const areaOptions = [
  "소형 (60㎡ 미만)",
  "중형 (60~85㎡)",
  "대형 (85㎡ 이상)",
  "상관없음",
];

const budgetOptions = [
  "15억 이하",
  "15억 ~ 25억",
  "25억 ~ 35억",
  "35억 ~ 50억",
  "50억 이상",
];

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [complex, setComplex] = useState("");
  const [area, setArea] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/50 px-6 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-emerald-100">
          <Send className="size-5 text-emerald-600" />
        </div>
        <h3 className="mt-4 text-[15px] font-bold text-gray-900">
          상담 신청이 완료되었습니다
        </h3>
        <p className="mt-2 text-[14px] text-gray-500">
          24시간 내에 전문 중개사가 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name" className="text-[13px] font-semibold text-gray-700">
          이름
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="홍길동"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="h-10 rounded-xl border-gray-200 text-[14px]"
        />
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="phone" className="text-[13px] font-semibold text-gray-700">
          연락처
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="010-0000-0000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="h-10 rounded-xl border-gray-200 text-[14px]"
        />
      </div>

      {/* Complex Select */}
      <div className="space-y-1.5">
        <Label className="text-[13px] font-semibold text-gray-700">
          관심 단지
        </Label>
        <Select value={complex} onValueChange={setComplex}>
          <SelectTrigger className="h-10 w-full rounded-xl border-gray-200 text-[14px]">
            <SelectValue placeholder="단지를 선택하세요" />
          </SelectTrigger>
          <SelectContent>
            {complexOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Area Select */}
      <div className="space-y-1.5">
        <Label className="text-[13px] font-semibold text-gray-700">
          면적대
        </Label>
        <Select value={area} onValueChange={setArea}>
          <SelectTrigger className="h-10 w-full rounded-xl border-gray-200 text-[14px]">
            <SelectValue placeholder="면적대를 선택하세요" />
          </SelectTrigger>
          <SelectContent>
            {areaOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Budget Select */}
      <div className="space-y-1.5">
        <Label className="text-[13px] font-semibold text-gray-700">
          예산
        </Label>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger className="h-10 w-full rounded-xl border-gray-200 text-[14px]">
            <SelectValue placeholder="예산 범위를 선택하세요" />
          </SelectTrigger>
          <SelectContent>
            {budgetOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-[13px] font-semibold text-gray-700">
          메시지
        </Label>
        <Textarea
          id="message"
          placeholder="궁금하신 사항이나 상담 내용을 입력해 주세요."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="rounded-xl border-gray-200 text-[14px]"
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        className="h-11 w-full bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25"
      >
        상담 신청하기
        <Send className="ml-1 size-4" />
      </Button>
    </form>
  );
}
