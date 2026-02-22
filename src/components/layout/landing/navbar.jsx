'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileSidebar } from "./mobile-sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const shouldBeScrolled = window.scrollY > 20;
            setScrolled(shouldBeScrolled);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="sticky top-0 z-50 w-full">
            {/* Layer 1: Background penuh saat belum scroll (fade out saat scroll) */}
            <div
                className="absolute inset-0 backdrop-blur-xl border-b border-border/30 transition-opacity duration-500"
                style={{
                    backgroundColor: 'hsl(var(--background) / 0.85)',
                    opacity: scrolled ? 0 : 1,
                    pointerEvents: 'none',
                }}
            />

            {/* Layer 2: Container konten */}
            <div className={`relative w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${scrolled ? 'px-4 md:px-8 pt-3 pb-3' : 'px-4 md:px-8 pt-0 pb-0'}
            `}>
                {/* Inner card: fade in sebagai floating card saat di-scroll */}
                <div className={`w-full max-w-6xl mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${scrolled
                        ? 'bg-card/95 backdrop-blur-xl rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-border/80 px-6 md:px-8 py-4'
                        : 'bg-transparent rounded-none shadow-none border-transparent px-2 md:px-0 py-5'
                    }
                `}>
                    <nav className="flex items-center justify-between">

                        {/* Kiri: Logo + Nav Links */}
                        <div className="flex items-center gap-6 md:gap-8">
                            <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
                                <div className="w-9 h-9 flex-shrink-0 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold italic text-lg">
                                    e
                                </div>
                                <span className="text-xl font-bold tracking-tight hidden sm:inline-block">
                                    Ecomora
                                </span>
                            </Link>
                            <div className="hidden md:flex items-center gap-1">
                                <Link href="#fitur" className="px-3 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">Fitur</Link>
                                <Link href="#harga" className="px-3 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">Harga</Link>
                                <Link href="#inspirasi" className="px-3 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">Inspirasi</Link>
                            </div>
                        </div>

                        {/* Kanan: Auth + Theme */}
                        <div className="flex items-center gap-3">
                            <div className="hidden md:flex items-center gap-1.5">
                                <Button variant="ghost" asChild className="font-medium text-sm px-4 rounded-full">
                                    <Link href="/login">Masuk</Link>
                                </Button>
                                <Button asChild className="rounded-full px-5 text-sm font-semibold shadow-sm">
                                    <Link href="/register">Daftar</Link>
                                </Button>
                            </div>
                            <div className="flex items-center gap-1.5 border-l border-border/50 pl-3 ml-1">
                                <ThemeToggle />
                                <MobileSidebar />
                            </div>
                        </div>

                    </nav>
                </div>
            </div>
        </div>
    );
}
