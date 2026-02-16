import Link from "next/link";
import { MapPin, Clock, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AgentCardProps {
  name: string;
  officeName: string;
  dongArea: string;
  experience: number;
  specialties: string[];
}

export function AgentCard({
  name,
  officeName,
  dongArea,
  experience,
  specialties,
}: AgentCardProps) {
  // Generate initials for the avatar placeholder
  const initials = name.slice(0, 1);

  return (
    <div className="rounded-2xl border border-gray-200/60 bg-white p-5 transition-all hover:border-blue-200/60 hover:shadow-lg hover:shadow-blue-900/[0.04] sm:p-6">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-lg font-bold text-white shadow-sm">
          {initials}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-bold text-gray-900">{name}</h3>
            <Badge className="shrink-0 border-blue-200 bg-blue-50 text-blue-700">
              <BadgeCheck className="size-3" />
              인증됨
            </Badge>
          </div>
          <p className="mt-0.5 text-[13px] text-gray-400">{officeName}</p>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-gray-500">
        <div className="flex items-center gap-1">
          <MapPin className="size-3.5 text-gray-400" />
          <span>{dongArea} 전문</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="size-3.5 text-gray-400" />
          <span>경력 {experience}년</span>
        </div>
      </div>

      {/* Specialties */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {specialties.map((specialty) => (
          <span
            key={specialty}
            className="rounded-md bg-gray-100 px-2 py-0.5 text-[12px] font-medium text-gray-600"
          >
            {specialty}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-4">
        <Link href="/lead">
          <Button
            variant="outline"
            className="h-9 w-full border-blue-200 text-[13px] font-semibold text-blue-600 transition-all hover:border-blue-300 hover:bg-blue-50"
          >
            상담 신청
          </Button>
        </Link>
      </div>
    </div>
  );
}
