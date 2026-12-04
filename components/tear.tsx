import { cn } from "@/lib/utils";

interface TearProps {
  position: "top" | "bottom";
  fill: string;
  className?: string;
}

/**
 * Hand-drawn ragged/torn paper edge separator matching the Apocalypse Coffee tear motif.
 * Uses irregular uneven fiber notches and plateaus (never a smooth sine wave).
 * Filled with the adjacent band color; top hangs down into the section, bottom flips up.
 */
export function Tear({ position, fill, className }: TearProps) {
  return (
    <svg
      className={cn(
        "tear",
        position === "top" ? "tear--top" : "tear--bot",
        className
      )}
      style={{ color: fill }}
      viewBox="0 0 1200 132"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="-20" y="-12" width="1240" height="14" fill="currentColor" />
      <path
        fill="currentColor"
        d="M-10 0 L1210 0 L1210 56 L1194 61 L1182 54 L1169 69 L1158 64 L1146 74 L1133 58 L1119 63 L1108 51 L1094 55 L1081 47 L1068 62 L1057 59 L1042 78 L1029 72 L1018 81 L1004 66 L992 70 L979 54 L966 59 L953 45 L939 53 L926 48 L912 65 L898 61 L886 73 L871 67 L859 83 L846 76 L834 86 L821 71 L808 75 L796 57 L782 62 L769 49 L756 56 L743 44 L730 58 L716 53 L703 70 L691 65 L678 79 L664 73 L652 88 L639 79 L627 84 L614 68 L601 72 L589 55 L575 61 L562 48 L549 54 L536 46 L523 63 L511 58 L497 75 L484 69 L472 82 L458 75 L446 89 L433 80 L420 85 L408 67 L395 72 L383 56 L369 62 L356 49 L343 55 L330 43 L317 59 L304 54 L291 71 L279 66 L266 78 L252 72 L240 86 L227 77 L215 82 L202 65 L189 70 L177 54 L163 60 L150 47 L137 53 L124 45 L111 61 L99 57 L85 74 L72 68 L60 80 L46 73 L34 84 L21 71 L9 76 L-10 60 Z"
      />
    </svg>
  );
}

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
