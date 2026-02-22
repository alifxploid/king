"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * FloatingInput — input dengan floating label modern.
 * Label hidup di dalam input dan naik ke atas saat fokus atau ada value.
 * Mendukung type password dengan toggle show/hide bawaan.
 *
 * Props:
 *  - id (string, wajib)
 *  - label (string, wajib) — teks label
 *  - icon (LucideIcon, opsional) — icon di kiri
 *  - type ("text" | "email" | "password" | dst.)
 *  - className — override class wrapper
 *  - ...props — diteruskan ke <input>
 */
const FloatingInput = React.forwardRef(function FloatingInput(
    { id, label, type = "text", icon: Icon, className, onFocus, onBlur, onChange, ...props },
    ref
) {
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(
        // Inisialisasi dari defaultValue / value jika ada
        !!(props.defaultValue || props.value)
    );
    const [showPass, setShowPass] = React.useState(false);

    const isPassword = type === "password";
    const inputType = isPassword ? (showPass ? "text" : "password") : type;
    const isFloating = isFocused || hasValue;

    function handleFocus(e) {
        setIsFocused(true);
        onFocus?.(e);
    }

    function handleBlur(e) {
        setIsFocused(false);
        setHasValue(e.target.value.length > 0);
        onBlur?.(e);
    }

    function handleChange(e) {
        setHasValue(e.target.value.length > 0);
        onChange?.(e);
    }

    return (
        <div
            className={cn(
                "relative w-full rounded-xl border transition-all duration-200",
                "bg-background/60 dark:bg-muted/40 hover:border-muted-foreground/40",
                isFocused
                    ? "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.15)] bg-background dark:bg-muted/60"
                    : "border-input dark:border-border",
                className
            )}
        >
            {/* Icon kiri */}
            {Icon && (
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                    <Icon
                        className={cn(
                            "h-4 w-4 transition-colors duration-200",
                            isFocused ? "text-primary" : "text-muted-foreground"
                        )}
                    />
                </div>
            )}

            {/* Floating label */}
            <label
                htmlFor={id}
                className={cn(
                    "absolute pointer-events-none transition-all duration-200 origin-left select-none z-10",
                    Icon ? "left-10" : "left-4",
                    isFloating
                        ? cn(
                            "-top-2.5 text-[10px] font-semibold text-primary bg-background px-1.5 rounded-full",
                            Icon ? "left-9" : "left-3"
                        )
                        : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                )}
            >
                {label}
            </label>

            {/* Input */}
            <input
                ref={ref}
                id={id}
                type={inputType}
                className={cn(
                    "peer w-full bg-transparent text-sm text-foreground outline-none rounded-xl",
                    "pt-4 pb-2 pr-10",
                    Icon ? "pl-10" : "pl-4",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "[&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden",
                    // Autofill agar tidak hancurkan tampilan
                    "[-webkit-autofill]:!bg-transparent"
                )}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                {...props}
            />

            {/* Toggle show/hide password */}
            {isPassword && (
                <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
                    aria-label={showPass ? "Sembunyikan password" : "Tampilkan password"}
                >
                    {showPass
                        ? <EyeOff className="h-4 w-4" aria-hidden />
                        : <Eye className="h-4 w-4" aria-hidden />
                    }
                </button>
            )}
        </div>
    );
});

FloatingInput.displayName = "FloatingInput";

export { FloatingInput };
