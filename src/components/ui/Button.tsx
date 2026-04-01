"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "whatsapp" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      icon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "bg-gold-500 text-white hover:bg-gold-600 active:bg-gold-700 shadow-sm hover:shadow-gold",
      secondary:
        "bg-dark text-white hover:bg-dark-600 active:bg-dark-800",
      outline:
        "border-2 border-dark text-dark hover:bg-dark hover:text-white",
      ghost:
        "text-gold-500 hover:bg-gold-50 active:bg-gold-100",
      whatsapp:
        "bg-whatsapp text-white hover:bg-[#1FAD54] active:bg-[#1a9948]",
      danger:
        "bg-error text-white hover:bg-red-600",
    };

    const sizes = {
      sm: "px-4 py-2 text-body-sm gap-1.5",
      md: "px-8 py-3 text-body gap-2",
      lg: "px-10 py-4 text-body-lg gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-md transition-all duration-150 ease-in-out",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2",
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : icon ? (
          <span className="flex-shrink-0">{icon}</span>
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
