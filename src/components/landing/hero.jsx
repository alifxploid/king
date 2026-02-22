'use client';

import { useEffect, useRef } from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, MousePointerClick } from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import { animateIn } from "@/hooks/use-scroll-reveal";

export function Hero() {
    const badgeRef = useRef(null);
    const headingRef = useRef(null);
    const descRef = useRef(null);
    const formRef = useRef(null);
    const socialRef = useRef(null);
    const phoneRef = useRef(null);       // WAAPI load-in (scale + opacity)
    const phoneWrapperRef = useRef(null); // Scroll parallax + 3D tilt (transform only)
    const statsLeftRef = useRef(null);
    const statsRightRef = useRef(null);
    const sectionRef = useRef(null);
    const typewriterRef = useRef(null); // Typewriter cycling pada H1

    // === Animasi load-in saat halaman pertama dibuka ===
    useEffect(() => {
        const items = [
            { ref: badgeRef, from: 'fade-down', delay: 0 },
            { ref: headingRef, from: 'fade-up', delay: 120 },
            { ref: descRef, from: 'fade-up', delay: 240 },
            { ref: formRef, from: 'fade-up', delay: 360 },
            { ref: socialRef, from: 'fade-up', delay: 460 },
            { ref: phoneRef, from: 'fade-scale', delay: 300 },
            { ref: statsLeftRef, from: 'fade-left', delay: 550 },
            { ref: statsRightRef, from: 'fade-right', delay: 650 },
        ];
        items.forEach(({ ref, from, delay }) => {
            animateIn(ref.current, from, 750, delay);
        });
    }, []);

    // === Typewriter cycling pada kata punchline H1 ===
    useEffect(() => {
        const WORDS = ['Seketika.', 'Instan.', 'Bebas.', 'Mudah.'];
        const TYPE_SPEED = 75;   // ms per karakter saat mengetik
        const DELETE_SPEED = 45; // ms per karakter saat menghapus
        const PAUSE_AFTER = 1800; // ms setelah kata selesai diketik
        const PAUSE_BEFORE = 300; // ms sebelum mulai ketik kata baru

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timerId = null;

        const el = typewriterRef.current;
        if (!el) return;

        // Mulai typewriter setelah heading muncul (delay sama dengan heading)
        const startDelay = setTimeout(() => {
            const tick = () => {
                const currentWord = WORDS[wordIndex];

                if (!isDeleting) {
                    // Mengetik
                    charIndex++;
                    el.textContent = currentWord.slice(0, charIndex);

                    if (charIndex === currentWord.length) {
                        // Selesai ketik → tunggu lalu hapus
                        isDeleting = true;
                        timerId = setTimeout(tick, PAUSE_AFTER);
                        return;
                    }
                } else {
                    // Menghapus
                    charIndex--;
                    el.textContent = currentWord.slice(0, charIndex);

                    if (charIndex === 0) {
                        // Selesai hapus → pindah ke kata berikutnya
                        isDeleting = false;
                        wordIndex = (wordIndex + 1) % WORDS.length;
                        timerId = setTimeout(tick, PAUSE_BEFORE);
                        return;
                    }
                }

                timerId = setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
            };

            tick();
        }, 900); // mulai setelah heading WAAPI selesai (~120ms delay + 750ms durasi)

        return () => {
            clearTimeout(startDelay);
            clearTimeout(timerId);
        };
    }, []);

    // === Animasi scroll: parallax + 3D tilt pada phoneWrapperRef ===
    useEffect(() => {
        const wrapper = phoneWrapperRef.current;
        const section = sectionRef.current;
        if (!wrapper || !section) return;

        let rafId = null;

        const onScroll = () => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const sectionBottom = section.getBoundingClientRect().bottom + scrollY;

                // Hanya berlaku selama section Hero masih di viewport
                if (scrollY > sectionBottom) {
                    rafId = null;
                    return;
                }

                // Parallax: naik lebih lambat dari halaman (depth effect)
                const parallax = scrollY * 0.13;

                // 3D Tilt: sedikit miring ke depan, max 7 derajat
                const tilt = Math.min(scrollY * 0.016, 7);

                // Scale: sedikit mengecil saat scroll (menjauh ke belakang)
                const scale = Math.max(1 - scrollY * 0.00018, 0.93);

                wrapper.style.transform = `
                    translateY(-${parallax}px)
                    perspective(900px)
                    rotateX(${tilt}deg)
                    scale(${scale})
                `;

                rafId = null;
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <section ref={sectionRef} className="w-full relative overflow-hidden bg-background lg:min-h-svh flex flex-col justify-start">
            {/* Dekorasi latar */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[500px] bg-gradient-to-b from-primary/8 to-transparent blur-3xl -z-10 pointer-events-none" />

            <div className="px-4 md:px-8 max-w-6xl mx-auto w-full">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pt-20 pb-16 md:pt-24 md:pb-24 lg:pt-28 lg:pb-28">

                    {/* Kolom Kiri: Teks */}
                    <div className="flex flex-col gap-8">
                        {/* Badge */}
                        <div ref={badgeRef} style={{ opacity: 0 }} className="inline-flex w-max items-center gap-1.5 rounded-full border bg-secondary/60 px-3 py-1 text-xs font-semibold text-secondary-foreground">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
                            </span>
                            V1.0 — Ecomora Kini Hadir
                        </div>

                        {/* Heading */}
                        <div ref={headingRef} style={{ opacity: 0 }} className="space-y-5">
                            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground leading-[1.1]">
                                Bangun Bisnis Digitalmu,
                                <br />
                                {/* Typewriter cycling + cursor blink */}
                                <span className="text-primary inline-flex items-baseline gap-[2px]">
                                    <span ref={typewriterRef}>Seketika.</span>
                                    <span
                                        aria-hidden
                                        className="inline-block w-[3px] h-[0.85em] bg-primary rounded-sm ml-0.5"
                                        style={{
                                            animation: 'cursorBlink 1.1s step-start infinite',
                                        }}
                                    />
                                </span>
                            </h1>
                            <p ref={descRef} style={{ opacity: 0 }} className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-[480px]">
                                Satu link cerdas untuk biolink elegan, jualan produk digital, dan terima dukungan dari audiensmu. Mulai gratis, tanpa kartu kredit.
                            </p>
                        </div>

                        {/* Form */}
                        <div ref={formRef} style={{ opacity: 0 }} className="flex items-center w-full max-w-md bg-background border border-border rounded-full shadow-sm p-1.5 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 transition-all">
                            <div className="flex items-center flex-1 pl-3 overflow-hidden">
                                <span className="text-muted-foreground text-sm font-medium whitespace-nowrap shrink-0">ecomora.com/</span>
                                <input
                                    className="bg-transparent border-none outline-none text-sm text-foreground font-medium placeholder:text-muted-foreground/60 w-full min-w-0 ml-0.5"
                                    placeholder="usernamekamu"
                                    type="text"
                                    suppressHydrationWarning
                                />
                            </div>
                            <Button asChild className="rounded-full shrink-0 px-5 h-9 text-sm font-semibold">
                                <Link href="/register" className="flex items-center gap-1.5">Klaim <ArrowRight className="h-3.5 w-3.5" /></Link>
                            </Button>
                        </div>

                        {/* Social Proof */}
                        <div ref={socialRef} style={{ opacity: 0 }} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="flex -space-x-2.5 shrink-0">
                                {[11, 12, 13].map((i) => (
                                    <img key={i} className="h-8 w-8 rounded-full ring-2 ring-background object-cover" src={`https://i.pravatar.cc/100?img=${i}`} alt="" />
                                ))}
                            </div>
                            <span>Dipercaya <strong className="text-foreground font-semibold">10.000+</strong> kreator Indonesia</span>
                        </div>
                    </div>

                    {/* Kolom Kanan: iPhone Mockup */}
                    <div className="hidden lg:flex items-center justify-center relative">
                        <div className="absolute w-80 h-80 bg-primary/20 rounded-full blur-[100px] -z-10" />

                        {/* phoneWrapperRef: menerima transform scroll parallax + tilt */}
                        {/* Dipisah dari phoneRef agar tidak konflik dengan WAAPI fill:forwards */}
                        <div
                            ref={phoneWrapperRef}
                            className="relative w-[300px] lg:w-[310px]"
                            style={{ transformOrigin: 'center bottom', willChange: 'transform' }}
                        >
                            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[80px] -z-10" />

                            {/* phoneRef: menerima WAAPI load-in fade-scale */}
                            <div ref={phoneRef} style={{ opacity: 0 }}>
                                <Iphone className="w-full h-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
                                    <div className="w-full h-full pt-16 px-4 pb-5 flex flex-col items-center gap-5 bg-slate-50 dark:bg-zinc-950">
                                        <img className="h-16 w-16 rounded-full object-cover ring-4 ring-slate-50 dark:ring-zinc-950 shadow-md" src="https://i.pravatar.cc/150?img=68" alt="profile" />
                                        <div className="text-center space-y-0.5">
                                            <p className="font-bold text-base dark:text-zinc-100">Alex Creator</p>
                                            <p className="text-xs text-muted-foreground dark:text-zinc-400">Digital Artist & Writer</p>
                                        </div>
                                        <div className="w-full space-y-2.5 mt-1">
                                            {[
                                                { label: "Beli Preset Lightroom", sub: "Rp 75.000" },
                                                { label: "Dukung dengan Kopi", sub: "Mulai Rp 10.000" },
                                                { label: "Download Ebook Gratis", sub: "Gratis" },
                                            ].map((item, i) => (
                                                <div key={i} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-[0_1px_4px_rgba(0,0,0,0.08)] dark:shadow-none flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform">
                                                    <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200 truncate">{item.label}</span>
                                                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 shrink-0 ml-2">{item.sub}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Iphone>
                            </div>

                            {/* Floating stats cards */}
                            <div ref={statsLeftRef} style={{ opacity: 0 }} className="absolute -left-36 top-1/3 bg-card border shadow-lg rounded-2xl px-4 py-3 flex items-center gap-3 min-w-max">
                                <div className="h-9 w-9 bg-green-500/10 rounded-full flex items-center justify-center shrink-0">
                                    <TrendingUp className="h-4 w-4 text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Pendapatan bulan ini</p>
                                    <p className="font-bold text-sm">Rp 4.200.000</p>
                                </div>
                            </div>
                            <div ref={statsRightRef} style={{ opacity: 0 }} className="absolute -right-36 bottom-1/3 bg-card border shadow-lg rounded-2xl px-4 py-3 flex items-center gap-3 min-w-max">
                                <div className="h-9 w-9 bg-blue-500/10 rounded-full flex items-center justify-center shrink-0">
                                    <MousePointerClick className="h-4 w-4 text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Klik hari ini</p>
                                    <p className="font-bold text-sm">1.847</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
