"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const initialsOf = (name: string) =>
  name
    .split(/[\s&.,-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

/** A company's logo, or its initials when there's no logo or it won't load. */
export default function CompanyLogo({
  name = "",
  logo,
  className,
}: {
  name?: string;
  logo?: string | null;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md",
        className
      )}
    >
      {logo && failed !== logo ? (
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          className="object-contain p-1"
          onError={() => setFailed(logo)}
        />
      ) : (
        <span
          aria-hidden
          className="flex h-full w-full items-center justify-center bg-monzo-brand/10 text-lg font-bold text-monzo-brand"
        >
          {initialsOf(name)}
        </span>
      )}
    </div>
  );
}
