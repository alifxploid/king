'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function CTA() {
    // Seluruh blok konten muncul bersama dari bawah + sedikit scale
    const contentRef = useScrollReveal({ from: 'fade-scale', duration: 750, threshold: 0.2 });

    return (
        <section className="py-24 md:py-32 bg-muted/30 border-t border-border/50">
            <div className="px-4 md:px-8 max-w-6xl mx-auto">
                <div ref={contentRef} style={{ opacity: 0 }} className="relative overflow-hidden rounded-3xl border bg-card px-8 py-16 md:px-16 md:py-20 text-center shadow-sm">
                    {/* Dekorasi */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/8 blur-[80px] -z-10 pointer-events-none" />
                    <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

                    {/* Konten */}
                    <div className="mx-auto max-w-2xl space-y-6">
                        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                            Siap Mulai Perjalanan Kreatormu?
                        </h2>
                        <p className="text-muted-foreground md:text-lg leading-relaxed">
                            Bergabunglah dengan ribuan kreator Indonesia yang sudah memonetisasi audiensnya bersama Ecomora. Gratis selamanya, upgrade kapan saja.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                            <Button asChild size="lg" className="h-12 px-8 rounded-full font-semibold w-full sm:w-auto shadow-sm hover:shadow-md transition-shadow">
                                <Link href="/register" className="flex items-center gap-2">
                                    Daftar Gratis Sekarang
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="h-12 px-8 rounded-full font-semibold w-full sm:w-auto">
                                <Link href="/login">Sudah Punya Akun?</Link>
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground pt-1">Tidak perlu kartu kredit · Gratis selamanya · Mulai dalam 30 detik</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
