import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* A quiet card for copy that would otherwise sit on a bare background: warm paper, a hairline sage border, a short sage
   rule on the top edge and a soft shadow. Variants for sage and tan bands. */
export function TextCard({
  children,
  className,
  tone = "paper",
  center = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "sage" | "tan";
  center?: boolean;
}) {
  return (
    <div
      className={cn(
        "tbox",
        tone === "sage" && "tbox--sage",
        tone === "tan" && "tbox--tan",
        center && "tbox--center text-center",
        className
      )}
    >
      {children}
    </div>
  );
}
