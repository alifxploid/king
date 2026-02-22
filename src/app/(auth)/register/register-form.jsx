"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/auth/floating-input";
import { ArrowRight, Loader2, AlertCircle, CheckCircle2, User, Mail, Lock } from "lucide-react";
import { signup } from "../actions";

export function RegisterForm() {
    const [isPending, startTransition] = React.useTransition();
    const [error, setError] = React.useState("");
    const [success, setSuccess] = React.useState("");

    async function onSubmit(event) {
        event.preventDefault();
        setError("");
        setSuccess("");

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name")?.trim();
        const email = formData.get("email")?.trim();
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        // === Validasi client-side ===
        if (!name || name.length < 2) {
            setError("Nama lengkap minimal 2 karakter.");
            return;
        }
        if (!email) {
            setError("Email tidak boleh kosong.");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Format email tidak valid.");
            return;
        }
        if (!password || password.length < 8) {
            setError("Password harus memiliki minimal 8 karakter.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Konfirmasi password tidak cocok.");
            return;
        }

        // === Kirim ke server action ===
        startTransition(async () => {
            const response = await signup({ name, email, password });
            if (response && !response.success) {
                setError(response.error);
            } else if (response && response.success) {
                setSuccess(response.message);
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

            {/* Success */}
            {success && (
                <div className="p-3 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/20 dark:border-emerald-900/50 rounded-xl flex items-start gap-2 animate-in slide-in-from-top-2 fade-in duration-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    <p>{success}</p>
                </div>
            )}

            <form onSubmit={onSubmit} noValidate className="grid gap-4">

                {/* Nama Lengkap */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "0ms", animationFillMode: "both" }}
                >
                    <FloatingInput
                        id="name"
                        name="name"
                        type="text"
                        label="Nama Lengkap"
                        icon={User}
                        autoCapitalize="words"
                        autoComplete="name"
                        disabled={isPending}
                    />
                    <p className="mt-1.5 ml-1 text-[11px] text-muted-foreground/70 italic">
                        * A/N rekening pencairan dana.
                    </p>
                </div>

                {/* Email */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "70ms", animationFillMode: "both" }}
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
                    style={{ animationDelay: "140ms", animationFillMode: "both" }}
                >
                    <FloatingInput
                        id="password"
                        name="password"
                        type="password"
                        label="Password (min. 8 karakter)"
                        icon={Lock}
                        required
                        autoComplete="new-password"
                        disabled={isPending}
                    />
                </div>

                {/* Konfirmasi Password */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                    style={{ animationDelay: "210ms", animationFillMode: "both" }}
                >
                    <FloatingInput
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        label="Konfirmasi Password"
                        icon={Lock}
                        required
                        autoComplete="new-password"
                        disabled={isPending}
                    />
                </div>

                {/* Tombol Submit */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500 mt-1"
                    style={{ animationDelay: "280ms", animationFillMode: "both" }}
                >
                    <Button
                        disabled={isPending}
                        className="w-full h-12 rounded-xl font-semibold text-sm shadow-md hover:shadow-primary/25 hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 group"
                    >
                        {isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <span className="flex items-center gap-2">
                                Buat Akun <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                        )}
                    </Button>
                </div>
            </form>

            {/* Link Masuk */}
            <div
                className="animate-in fade-in slide-in-from-bottom-3 duration-500 text-center text-sm text-muted-foreground"
                style={{ animationDelay: "340ms", animationFillMode: "both" }}
            >
                Sudah punya akun?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-primary hover:underline hover:underline-offset-4 transition-all"
                >
                    Masuk di sini
                </Link>
            </div>
        </div>
    );
}
