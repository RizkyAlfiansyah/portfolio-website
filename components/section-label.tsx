import { LabelSticker } from "./stickers";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ number, children, className }: SectionLabelProps) {
  return (
    <p className={cn("lbl", className)}>
      <span className="mr-1.5">{number} /</span>
      <span>{children}</span>
      <LabelSticker number={number} />
    </p>
  );
}
