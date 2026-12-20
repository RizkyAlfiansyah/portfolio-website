import { cn } from "@/lib/utils";

interface RaggedRuleProps {
  className?: string;
}

/**
 * Thin hand-drawn irregular horizontal strip rule (viewBox 0 0 1240 14).
 */
export function RaggedRule({ className }: RaggedRuleProps) {
  return (
    <svg
      className={cn("ragged-rule", className)}
      viewBox="0 0 1240 14"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M0 6.5 L48 5.2 L94 7.4 L142 4.8 L196 6.9 L248 5.1 L310 7.6 L364 4.9 L422 6.8 L480 5.0 L544 7.5 L602 4.7 L668 6.9 L726 5.2 L790 7.4 L848 4.8 L912 6.8 L972 5.1 L1036 7.5 L1096 4.9 L1162 6.8 L1240 5.6 L1240 9.4 L1160 10.6 L1094 8.7 L1034 11.2 L970 8.9 L910 10.7 L846 8.6 L788 11.1 L724 9.0 L666 10.8 L600 8.6 L542 11.2 L478 8.9 L420 10.6 L362 8.7 L308 11.3 L246 8.9 L194 10.7 L140 8.6 L92 11.0 L46 8.9 L0 10.2 Z"
      />
    </svg>
  );
}
