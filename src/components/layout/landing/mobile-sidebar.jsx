'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navLinks = [
    { label: "Fitur", href: "#fitur" },
    { label: "Harga", href: "#harga" },
    { label: "Inspirasi", href: "#inspirasi" },
];

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden h-9 w-9">
                    <Menu className="h-4.5 w-4.5" />
                    <span className="sr-only">Buka Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] max-w-[85vw] sm:w-[340px] sm:max-w-[340px] flex flex-col overflow-y-auto">
                {/* Header */}
                <SheetHeader className="text-left pb-2 px-4">
                    <SheetTitle className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold italic text-sm">e</div>
                        Ecomora
                    </SheetTitle>
                </SheetHeader>

                {/* Nav links */}
                <nav className="flex flex-col gap-1 px-4 flex-1">
                    {navLinks.map(({ label, href }) => (
                        <Link
                            key={label}
                            href={href}
                            className="flex items-center px-3 py-3 rounded-xl text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Auth buttons */}
                <div className="flex flex-col gap-2.5 px-4 pb-6 pt-4 border-t mt-auto">
                    <Button variant="outline" asChild className="w-full h-11 rounded-full font-semibold">
                        <Link href="/login">Masuk</Link>
                    </Button>
                    <Button asChild className="w-full h-11 rounded-full font-semibold">
                        <Link href="/register">Daftar</Link>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
