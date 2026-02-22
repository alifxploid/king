'use client';

import { Link2, Box, Heart, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal";

const featuresList = [
    {
        title: "Satu Link, Ribuan Peluang",
        description: "Buat halaman biolink cantik dalam hitungan detik. Kumpulkan semua tautan sosial media, karya, dan tokomu di satu tempat yang rapi.",
        icon: Link2,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        title: "Jual Produk Digital",
        description: "E-book, preset, template, hingga membership. Kami urus pembayaran dan pengirimannya — kamu fokus berkarya.",
        icon: Box,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
    {
        title: "Terima Tip & Donasi",
        description: "Biarkan audiens mendukung karyamu secara finansial. Terima tip dalam hitungan klik, langsung masuk ke saldo.",
        icon: Heart,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
    },
    {
        title: "Analitik Mendalam",
        description: "Pantau performa link, lihat asal pengunjung, dan produk mana yang paling banyak dicari audiensmu.",
        icon: BarChart3,
        color: "text-green-500",
        bg: "bg-green-500/10",
    },
    {
        title: "Transaksi Aman",
        description: "Pembayaran terenkripsi end-to-end. Pencairan dana ke rekening bank langsung tanpa ribet.",
        icon: ShieldCheck,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
    },
    {
        title: "Cepat & Andal",
        description: "Halaman biolink-mu terbuka dalam milidetik. Ditenagai infrastruktur CDN global untuk pengalaman terbaik.",
        icon: Zap,
        color: "text-primary",
        bg: "bg-primary/10",
    },
];

export function Features() {
    // Scroll reveal untuk section header
    const headerRef = useScrollReveal({ from: 'fade-up', duration: 700, threshold: 0.2 });
    // Stagger reveal untuk tiap card
    const gridRef = useStaggerReveal('[data-feature-card]', {
        from: 'fade-up',
        duration: 600,
        baseDelay: 0,
        stagger: 90,
        threshold: 0.08,
    });

    return (
        <section id="fitur" className="py-24 md:py-32 bg-muted/30 border-t border-border/50">
            <div className="px-4 md:px-8 max-w-6xl mx-auto">
                {/* Header */}
                <div ref={headerRef} style={{ opacity: 0 }} className="max-w-2xl mx-auto text-center mb-16">
                    <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Fitur Unggulan</p>
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                        Semua yang Dibutuhkan Kreator
                    </h2>
                    <p className="text-muted-foreground md:text-lg mt-4 leading-relaxed">
                        Tidak perlu website rumit. Ecomora memberikan semua alat monetisasi dalam satu dasbor yang super simpel.
                    </p>
                </div>

                {/* Grid */}
                <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {featuresList.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                data-feature-card
                                style={{ opacity: 0 }}
                                className="group flex flex-col gap-5 p-7 border rounded-2xl bg-card shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
                            >
                                <div className={`h-12 w-12 rounded-xl ${feature.bg} flex items-center justify-center`}>
                                    <Icon className={`h-5 w-5 ${feature.color}`} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
