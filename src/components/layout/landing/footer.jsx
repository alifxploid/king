import Link from "next/link";

const footerLinks = {
    Produk: [
        { label: "Fitur Biolink", href: "#fitur" },
        { label: "Jual Produk Digital", href: "#fitur" },
        { label: "Harga", href: "#harga" },
    ],
    Perusahaan: [
        { label: "Tentang Kami", href: "#" },
        { label: "Karier", href: "#" },
        { label: "Hubungi Kami", href: "#" },
    ],
    Legal: [
        { label: "Kebijakan Privasi", href: "#" },
        { label: "Syarat Penggunaan", href: "#" },
    ],
};

export function Footer() {
    return (
        <footer className="w-full border-t border-border/50 bg-background">
            <div className="px-4 md:px-8 max-w-6xl mx-auto py-16">
                {/* Grid: 1 kolom di mobile, 5 kolom di lg */}
                <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:grid-cols-5">

                    {/* Brand */}
                    <div className="col-span-2 sm:col-span-4 lg:col-span-2 flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2.5 group w-max">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold italic text-base">e</div>
                            <span className="font-bold text-xl tracking-tight">Ecomora</span>
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                            Pusat monetisasi kreator dan UMKM digital Indonesia. Satu link, ribuan peluang.
                        </p>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category} className="flex flex-col gap-3">
                            <h3 className="text-sm font-semibold text-foreground">{category}</h3>
                            {links.map(({ label, href }) => (
                                <Link key={label} href={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    {label}
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="mt-14 pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} Ecomora. Seluruh Hak Cipta Dilindungi.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Dibuat dengan ❤️ di Indonesia
                    </p>
                </div>
            </div>
        </footer>
    );
}
