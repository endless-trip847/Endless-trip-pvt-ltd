import { SITE } from "@/lib/site";

export function PhoneDisplay({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">{SITE.phoneDisplay}</span>
      <span
        aria-hidden="true"
        className="inline-flex gap-[0.4em] whitespace-nowrap tabular-nums"
      >
        {SITE.phoneGroups.map((group) => (
          <span key={group}>{group}</span>
        ))}
      </span>
    </span>
  );
}
