import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/utils";
import { win98ButtonStyles } from "./Win98Button.styles";

export interface IWin98ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  primary?: boolean;
  active?: boolean;
  children: ReactNode;
}

export function Win98Button({
  size = "md",
  primary = false,
  active = false,
  className,
  type = "button",
  children,
  ...props
}: IWin98ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        win98ButtonStyles.base,
        win98ButtonStyles[size],
        primary && win98ButtonStyles.primary,
        active && win98ButtonStyles.active,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
