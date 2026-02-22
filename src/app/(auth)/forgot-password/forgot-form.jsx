"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/auth/floating-input";
import { ArrowLeft, Send, Loader2, AlertCircle, MailCheck } from "lucide-react";
import { resetPassword } from "../actions";

export function ForgotForm() {
    const [isPending, startTransition] = React.useTransition();
    const [isSuccess, setIsSuccess] = React.useState(false);
    const [error, setError] = React.useState("");
    const [sentTo, setSentTo] = React.useState("");

    async function onSubmit(event) {
        event.preventDefault();
        setError("");

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email")?.trim();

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

        startTransition(async () => {
            const response = await resetPassword({ email });
            if (response && !response.success) {
                setError(response.error);
            } else if (response && response.success) {
                setSentTo(email);
                setIsSuccess(true);
            }
        });
    }

    // === State: Email terkirim ===
    if (isSuccess) {
        return (
            <div className="grid gap-6 animate-in fade-in zoom-in-95 duration-500">
                {/* Ikon sukses besar */}
                <div className="flex flex-col items-center gap-4 py-4">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute h-20 w-20 rounded-full bg-primary/15 animate-ping" style={{ animationDuration: "2s" }} />
                        <div className="relative h-16 w-16 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center">
                            <MailCheck className="h-7 w-7 text-primary" />
                        </div>
                    </div>
                    <div className="text-center space-y-1.5">
                        <h3 className="font-bold text-lg text-foreground">Tautan Terkirim!</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Kami telah mengirimkan tautan reset password ke{" "}
                            <span className="font-semibold text-primary">{sentTo}</span>.
                            Periksa kotak masuk atau folder spam kamu.
                        </p>
                    </div>
                </div>

                <Button asChild variant="outline" className="h-11 rounded-xl font-medium hover:scale-[1.01] active:scale-[0.98] transition-all">
                    <Link href="/login" className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" /> Kembali ke Masuk
                    </Link>
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                    Tidak menerima email?{" "}
                    <button
                        type="button"
                        onClick={() => { setIsSuccess(false); setSentTo(""); }}
                        className="font-semibold text-primary hover:underline hover:underline-offset-4 transition-all"
                    >
                        Coba lagi
                    </button>
                </p>
            </div>
        );
    }

    // === State: Form input email ===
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
                        label="Alamat Email Terdaftar"
                        required
                        autoCapitalize="none"
                        autoComplete="email"
                        autoCorrect="off"
                        disabled={isPending}
                    />
                </div>

                {/* Tombol Submit */}
                <div
                    className="animate-in fade-in slide-in-from-bottom-3 duration-500 mt-1"
                    style={{ animationDelay: "80ms", animationFillMode: "both" }}
                >
                    <Button
                        disabled={isPending}
                        className="w-full h-12 rounded-xl font-semibold text-sm shadow-md hover:shadow-primary/25 hover:shadow-lg hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 group"
                    >
                        {isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <span className="flex items-center gap-2">
                                Kirim Tautan Reset
                                <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </span>
                        )}
                    </Button>
                </div>
            </form>

            {/* Kembali ke login */}
            <div
                className="animate-in fade-in slide-in-from-bottom-3 duration-500"
                style={{ animationDelay: "160ms", animationFillMode: "both" }}
            >
                <Link
                    href="/login"
                    className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" /> Kembali ke halaman Masuk
                </Link>
            </div>
        </div>
    );
}
