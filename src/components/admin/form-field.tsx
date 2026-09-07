import React from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  error?: string;
  as?: "input" | "textarea";
  rows?: number;
  helperText?: string;
  labelClassName?: string;
  wrapperClassName?: string;
}

export const FormField = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
  (
    {
      label,
      error,
      helperText,
      labelClassName,
      wrapperClassName,
      as = "input",
      className = "",
      ...props
    },
    ref
  ) => {
    const Component = as;

    return (
      <div className={cn("w-full space-y-2", wrapperClassName)}>
        <label
          className={cn(
            "block text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500",
            labelClassName
          )}
        >
          {label}
        </label>
        {/* @ts-ignore */}
        <Component
          ref={ref as any}
          className={cn(
            "w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60",
            as === "textarea" && "min-h-28 resize-y",
            className
          )}
          {...props}
        />
        {helperText && <p className="text-xs leading-relaxed text-zinc-500">{helperText}</p>}
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

FormField.displayName = "FormField";
