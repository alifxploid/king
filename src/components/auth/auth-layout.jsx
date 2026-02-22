import Link from "next/link";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function AuthLayout({ children, title, description }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background font-sans selection:bg-primary/30 relative overflow-hidden">
            {/* Dekorasi Background */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50" />
                <div className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] rounded-full bg-secondary/20 blur-[130px] mix-blend-multiply dark:mix-blend-screen opacity-30" />
            </div>

            <div className="absolute top-6 right-6 md:top-8 md:right-8 z-20">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-md flex flex-col items-center text-center space-y-8 p-6 md:p-8 relative z-10">
                <Link href="/" className="flex items-center space-x-2 mb-2 group">
                    <span className="font-extrabold text-3xl tracking-tight group-hover:text-primary transition-colors">NexOne</span>
                </Link>

                <div className="space-y-2 w-full">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
                    <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                </div>

                <div className="w-full bg-card/70 dark:bg-card/95 backdrop-blur-xl border border-border/50 dark:border-border/80 shadow-2xl shadow-foreground/5 rounded-3xl p-6 sm:p-8 relative overflow-hidden text-left">
                    {/* Animasi Subtle Glow di dalam Card */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none" />
                    <div className="relative z-10">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
