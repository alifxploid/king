import { Navbar } from "@/components/layout/landing/navbar";
import { Footer } from "@/components/layout/landing/footer";

export const metadata = {
    title: {
        template: "%s | Ecomora",
        default: "Ecomora - Satu Link untuk Semua Kebutuhan Digitalmu",
    },
    description: "Platform terbaik untuk kreator dan UMKM digital. Buat halaman link biolink, jual produk digital, dan terima dukungan dari penggemar dalam satu tempat.",
    keywords: ["biolink", "link in bio", "creator monetization", "jual produk digital", "toko online kreator", "ecomora"],
    openGraph: {
        title: "Ecomora - Bangun Bisnis Digitalmu Seketika",
        description: "Satu link ajaib untuk etalase digital, terima donasi, dan jualan produk digital.",
        // images: ["/og-image.jpg"],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Ecomora: Creator Commerce Platform",
        description: "Monetisasi karyamu dengan mudah.",
    },
};

export default function LandingLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col bg-background font-sans">
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}
