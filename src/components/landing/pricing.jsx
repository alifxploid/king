'use client';

import React from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal";

const plans = [
    {
        name: "Free",
        badge: null,
        description: "Mulai bangun audiensmu sekarang tanpa biaya apa pun.",
        price: "Gratis",
        period: "selamanya",
        ctaText: "Daftar Gratis",
        ctaLink: "/register",
        highlighted: false,
    },
    {
        name: "Pro",
        badge: "Paling Populer",
        description: "Fitur super lengkap untuk kreator dan bisnis profesional.",
        price: "Rp 59.000",
        period: "/ bulan",
        ctaText: "Mulai Pro - Rp 59.000/bulan",
        ctaLink: "/register",
        highlighted: true,
    },
];

const comparisonCategories = [
    {
        name: "LINK IN BIO",
        features: [
            { name: "Unlimited Link", free: true, pro: true },
            { name: "Analytics", free: "Basic", pro: "Advanced + Heatmap + Traffic Source + Device + Lokasi" },
            { name: "Custom Domain", free: false, pro: true },
            { name: "Custom Appearance", free: false, pro: "Custom CSS + Animasi + Dark/Light Mode" },
            { name: "Remove Logo Platform", free: false, pro: true },
            { name: "Tambahan Halaman", free: "4 halaman", pro: "10 halaman" },
            { name: "Tema Tampilan", free: "20 tema", pro: "50 tema" },
            { name: "Custom URL Slug", free: true, pro: true },
            { name: "Embedded Konten (YT/TikTok/IG)", free: true, pro: true },
            { name: "Link Scheduling", free: true, pro: true },
            { name: "QR Code Download", free: true, pro: true },
            { name: "SEO Basic (meta title & desc)", free: true, pro: true },
            { name: "Password Protected Page", free: false, pro: true },
        ]
    },
    {
        name: "STORE IN BIO",
        features: [
            { name: "Transaction Fee", free: <><span className="line-through text-muted-foreground/60 mr-1 text-xs">5%</span>3%</>, pro: <><span className="line-through text-primary/40 mr-1 text-xs">3%</span>1%</> },
            { name: "Withdrawal Fee", free: "Rp 2.000", pro: "Rp 1.000" },
            { name: "Unlimited Products", free: true, pro: true },
            { name: "E-course Video", free: "350 menit", pro: "850 menit" },
            { name: "Questionnaire Storage", free: "10 GB", pro: "30 GB" },
            { name: "Webhook", free: true, pro: true },
            { name: "Google Analytics & Meta Pixel", free: false, pro: true },
            { name: "WhatsApp Broadcast", free: false, pro: true },
            { name: "Email Collector & Blast", free: false, pro: true },
            { name: "Custom Call to Actions", free: false, pro: true },
            { name: "Custom Review", free: false, pro: true },
            { name: "Automate Workflow", free: false, pro: true },
            { name: "Automatic PDF Watermark", free: false, pro: true },
            { name: "File Sharing & Download", free: false, pro: true },
            { name: "Form & Kuesioner Custom", free: false, pro: true },
        ]
    },
    {
        name: "AFFILIATE",
        features: [
            { name: "Promosi produk orang lain di biolink", free: "Maks. 15 produk", pro: "150" },
            { name: "Komisi dari penjualan produk afiliasi", free: true, pro: true },
            { name: "Dashboard tracking klik & konversi afiliasi", free: "Basic", pro: "Advanced + Laporan Detail" },
            { name: "Pilihan produk afiliasi yang bisa dipromosiin", free: "Terbatas (kategori umum)", pro: "Semua kategori + produk eksklusif" },
            { name: "Withdraw komisi afiliasi", free: "Rp 5.000/penarikan", pro: "FREE" },
            { name: "Custom affiliate link di biolink", free: false, pro: true },
        ]
    },
    {
        name: "OTHERS",
        features: [
            { name: "Team Management", free: false, pro: true },
            { name: "Konsultasi Onboarding", free: false, pro: true },
            { name: "Any Custom Request", free: false, pro: true },
            { name: "Custom Pages", free: false, pro: true },
            { name: "Zapier / Webhook Integration", free: false, pro: true },
            { name: "Priority Support", free: false, pro: true },
        ]
    }
];

// Render nilai sel: true = Check, false = X, string = teks biasa
function CellValue({ value }) {
    if (value === true) {
        return (
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/10">
                <Check className="w-4 h-4 text-emerald-500" strokeWidth={2.5} />
            </span>
        );
    }
    if (value === false) {
        return (
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-muted">
                <X className="w-4 h-4 text-muted-foreground/40" strokeWidth={2} />
            </span>
        );
    }
    return (
        <span className="text-sm font-medium text-foreground/80 leading-snug text-center block">
            {value}
        </span>
    );
}

export function Pricing() {
    const headerRef = useScrollReveal({ from: 'fade-up', duration: 700, threshold: 0.2 });
    const cardsRef = useStaggerReveal('[data-pricing-card]', {
        from: 'fade-up',
        duration: 650,
        baseDelay: 0,
        stagger: 150,
        threshold: 0.1,
    });
    const tableRef = useScrollReveal({ from: 'fade-up', duration: 800, threshold: 0.1, delay: 200 });

    return (
        <section id="harga" className="py-24 md:py-32 bg-background border-t border-border/50">
            <div className="px-4 md:px-8 max-w-5xl mx-auto">

                {/* Header */}
                <div ref={headerRef} style={{ opacity: 0 }} className="max-w-2xl mx-auto text-center mb-16">
                    <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Harga</p>
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                        Sederhana & Transparan
                    </h2>
                    <p className="text-muted-foreground md:text-lg mt-4 leading-relaxed">
                        Pilih paket yang sesuai dengan kebutuhanmu. Tingkatkan ke Pro untuk fitur tanpa batas.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div ref={cardsRef} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-20">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            data-pricing-card
                            style={{ opacity: 0 }}
                            className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${plan.highlighted
                                ? "border-primary/40 bg-card shadow-[0_8px_40px_hsl(var(--primary)/0.12)] ring-1 ring-primary/20"
                                : "border-border bg-card/60 shadow-sm hover:shadow-md"
                                }`}
                        >
                            {plan.badge && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                                    <span className="inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-sm">
                                        {plan.badge}
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold">{plan.name}</h3>
                                <p className="text-sm text-muted-foreground mt-1.5 min-h-[40px]">{plan.description}</p>
                            </div>

                            <div className="text-center mb-8">
                                <span className="text-4xl md:text-5xl font-extrabold tracking-tight">{plan.price}</span>
                                <span className="text-sm text-muted-foreground ml-1.5">{plan.period}</span>
                            </div>

                            <div className="mt-auto">
                                <Button
                                    asChild
                                    size="lg"
                                    variant={plan.highlighted ? "default" : "outline"}
                                    className={`w-full h-12 text-sm font-semibold rounded-full ${!plan.highlighted ? "border-2" : "shadow-md"}`}
                                >
                                    <Link href={plan.ctaLink}>{plan.ctaText}</Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comparison Table */}
                <div ref={tableRef} style={{ opacity: 0 }} className="pt-10 border-t border-border/40">
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-bold tracking-tight">Perbandingan Fitur Lengkap</h3>
                        <p className="text-muted-foreground text-sm mt-2">Semua yang perlu kamu tahu sebelum memilih paket.</p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-border/50 shadow-sm">
                        <table className="w-full border-collapse min-w-[560px]">
                            <thead>
                                <tr className="border-b border-border/50">
                                    <th className="py-4 px-6 text-left text-sm font-semibold text-muted-foreground w-1/2 bg-muted/30">
                                        Fitur
                                    </th>
                                    <th className="py-4 px-4 text-center text-sm font-bold w-1/4 bg-muted/30">
                                        Free
                                    </th>
                                    <th className="py-4 px-4 text-center text-sm font-bold w-1/4 text-primary bg-primary/5">
                                        Pro
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonCategories.map((category, catIdx) => (
                                    <React.Fragment key={catIdx}>
                                        {/* Kategori */}
                                        <tr>
                                            <td
                                                colSpan={3}
                                                className="py-3 px-6 text-xs font-bold tracking-widest uppercase bg-muted border-y border-border text-foreground/60"
                                            >
                                                {category.name}
                                            </td>
                                        </tr>
                                        {/* Baris Fitur */}
                                        {category.features.map((feature, featIdx) => (
                                            <tr
                                                key={featIdx}
                                                className="group border-b border-border/30 last:border-b-0 hover:bg-muted/20 transition-colors duration-150"
                                            >
                                                <td className="py-4 px-6 text-sm font-medium text-foreground">
                                                    {feature.name}
                                                </td>
                                                <td className="py-4 px-4 align-middle">
                                                    <div className="flex items-center justify-center">
                                                        <CellValue value={feature.free} />
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 align-middle bg-primary/10 group-hover:bg-primary/15 transition-colors duration-150">
                                                    <div className="flex items-center justify-center">
                                                        <CellValue value={feature.pro} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </section>
    );
}
