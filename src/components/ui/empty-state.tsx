import Link from "next/link";
import { Briefcase } from "lucide-react";
import { Button } from "./button";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center mt-10 pb-10 text-center text-muted-foreground">
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-monzo-brand/10 text-monzo-brand">
        <Briefcase className="h-12 w-12" strokeWidth={1.5} aria-hidden />
      </div>
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      {description && (
        <p className="mt-2 text-lg w-2/3 mx-auto">{description}</p>
      )}
      {actionLabel && actionHref && (
        <Link href={actionHref} className="mt-4">
          <Button>{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
