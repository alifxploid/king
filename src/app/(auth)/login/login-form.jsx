"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/auth/floating-input";
import { ArrowRight, Loader2, AlertCircle, Mail, Lock } from "lucide-react";
import { login } from "../actions";

export function LoginForm() {
    const [isPending, startTransition] = React.useTransition();
    const [error, setError] = React.useState("");

    async function onSubmit(event) {
        event.preventDefault();
        setError("");

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email")?.trim();
        const password = formData.get("password");

        // === Validasi client-side ===
        if (!email) {
            setError("Email tidak boleh kosong.");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Format email tidak valid.");
            return;
        }
        if (!password || password.length < 6) {
            setError("Password minimal 6 karakter.");
            return;
        }

        // === Kirim ke server action ===
        startTransition(async () => {
            const response = await login({ email, password });
            if (response && !response.success) {
                setError(
                    response.error === "Invalid login credentials"
                        ? "Email atau password tidak valid."
                        : response.error
                );
            }
        });
    }

    return (
        <div className="grid gap-5">

            {/* Error */}
            {error && (
                <div className="p-3 text-sm text-destructive dark:text-red-400 bg-destructive/10 dark:bg-red-950/30 border border-destructive/20 dark:border-red-900/50 rounded-xl flex items-start gap-2 animate-in slide-in-from-top-2 fade-in duration-300">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <p>{error}</p>
                </div>
            )}

            <form onSubmit={onSubmit} noValidate className="grid gap-4">

                {/* Email */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "0ms", animationFillMode: "both" }}
                >
                    <FloatingInput
                        id="email"
                        name="email"
                        type="email"
                        label="Alamat Email"
                        icon={Mail}
                        required
                        autoCapitalize="none"
                        autoComplete="email"
                        autoCorrect="off"
                        disabled={isPending}
                    />
                </div>

                {/* Password */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "80ms", animationFillMode: "both" }}
                >
                    <FloatingInput
                        id="password"
                        name="password"
                        type="password"
                        label="Password"
                        icon={Lock}
                        required
                        autoComplete="current-password"
                        disabled={isPending}
                    />
                </div>

                {/* Lupa password */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500 text-right -mt-1"
                    style={{ animationDelay: "140ms", animationFillMode: "both" }}
                >
                    <Link
                        href="/forgot-password"
                        className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                        tabIndex={-1}
                    >
                        Lupa password?
                    </Link>
                </div>

                {/* Tombol Submit */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "200ms", animationFillMode: "both" }}
                >
                    <Button
                        disabled={isPending}
                        className="w-full h-12 rounded-xl font-semibold text-sm shadow-md hover:shadow-primary/25 hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all duration-200"
                    >
                        {isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <span className="flex items-center gap-2">
                                Masuk <ArrowRight className="h-4 w-4" />
                            </span>
                        )}
                    </Button>
                </div>
            </form>

            {/* Link Daftar */}
            <div
                className="animate-in fade-in slide-in-from-bottom-3 duration-500 text-center text-sm text-muted-foreground"
                style={{ animationDelay: "260ms", animationFillMode: "both" }}
            >
                Belum punya akun?{" "}
                <Link
                    href="/register"
                    className="font-semibold text-primary hover:underline hover:underline-offset-4 transition-all"
                >
                    Daftar Sekarang
                </Link>
            </div>
        </div>
    );
}
