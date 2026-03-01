"use client";

import * as React from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {
  FieldPath,
  FieldValues,
  UseFormRegister,
  FieldErrors,
  get,
} from "react-hook-form";

import { cn } from "@/core/lib/utils";

// ── Types ─────────────────────────────────────────────────────────────────────

interface FormInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> {
  /** Input ID (also used as field name for register) */
  id: TName;
  /** Visible label above the input */
  label?: string;
  /** RHF register function */
  register?: UseFormRegister<TFieldValues>;
  /** RHF errors object */
  errors?: FieldErrors<TFieldValues>;
  /** Hint text below the input */
  hint?: string;
  /** Mark the field as required (shows red *) */
  required?: boolean;
  /** Shows a spinner in the label area */
  isLoading?: boolean;
  /** Whether to render error message. Default = true */
  hasError?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

function FormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  id,
  label,
  type = "text",
  register,
  errors,
  className,
  required,
  isLoading,
  hint,
  hasError = true,
  ...props
}: FormInputProps<TFieldValues, TName>) {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  // Access nested errors safely
  const error = errors ? get(errors, id) : undefined;
  const hasFieldError = !!error?.message;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className="flex items-center gap-2 text-sm font-medium text-foreground"
        >
          <span>
            {label}
            {required && <span className="ml-1 text-destructive">*</span>}
          </span>
          {isLoading && (
            <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
          )}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative">
        <input
          id={id}
          type={inputType}
          {...(register ? register(id as FieldPath<TFieldValues>) : {})}
          aria-invalid={hasFieldError}
          className={cn(
            // Base styles
            "h-12 w-full rounded-lg border px-4 py-3 text-sm",
            "bg-background text-foreground",
            "placeholder:text-muted-foreground",
            "transition-colors duration-150 outline-none",
            "focus:border-primary focus:ring-2 focus:ring-primary/20",
            // Error state
            hasFieldError
              ? "border-destructive focus:ring-destructive/20"
              : "border-input",
            // Extra padding for password toggle
            isPassword && "pr-11",
          )}
          {...props}
        />

        {/* Password toggle button */}
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((prev) => !prev)}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "text-muted-foreground hover:text-foreground transition-colors",
              "focus:outline-none",
            )}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        )}
      </div>

      {/* Hint */}
      {hint && !hasFieldError && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}

      {/* Error Message */}
      {hasError && hasFieldError && (
        <p className="text-xs text-destructive" role="alert">
          {error.message as string}
        </p>
      )}
    </div>
  );
}

export { FormInput };
export type { FormInputProps };
