import { Briefcase, CalendarCheck, FileSignature } from "lucide-react";

const STEPS = [
  { icon: Briefcase, title: "Apply", text: "Send your CV in a few minutes" },
  { icon: CalendarCheck, title: "Interview", text: "Meet the team you’d join" },
  { icon: FileSignature, title: "Offer", text: "Read it and accept from one link" },
];

/** The way from a job post to an offer, beside the headline. */
export default function HeroCards() {
  return (
    <ol className="w-full max-w-md space-y-4 rounded-2xl bg-monzo-brand/10 p-6 sm:p-8">
      {STEPS.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-monzo-brand text-white">
            <Icon className="h-6 w-6" aria-hidden />
          </span>
          <span>
            <strong className="block text-base font-semibold">{title}</strong>
            <span className="text-sm text-gray-600">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
