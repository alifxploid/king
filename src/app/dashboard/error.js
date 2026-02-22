'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function DashboardError({ error, reset }) {
    useEffect(() => {
        // Log the error to an error reporting service if needed
        console.error('Dashboard Error:', error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
            <div className="bg-destructive/10 text-destructive p-4 rounded-full mb-6 relative">
                <div className="absolute inset-0 bg-destructive/20 rounded-full animate-ping opacity-50"></div>
                <AlertCircle className="w-10 h-10 relative z-10" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center tracking-tight">
                Oops! Sesuatu berjalan salah.
            </h2>
            <p className="text-muted-foreground mb-8 text-center max-w-md">
                Kami gagal memuat data dashboard. Mohon periksa koneksi internet Anda atau coba muat ulang halaman ini.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                    onClick={() => reset()}
                    className="flex items-center justify-center gap-2 bg-foreground text-background hover:bg-foreground/90 px-6 py-3 rounded-full font-medium transition-colors"
                >
                    <RefreshCcw className="w-4 h-4" />
                    Coba Lagi
                </button>
            </div>
        </div>
    );
}
