'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    X,
    LayoutDashboard,
    Box,
    ReceiptText,
    Users,
    PieChart,
    Settings,
    LogOut,
    Loader2
} from 'lucide-react';
import { useEffect, useTransition } from 'react';
import { logout } from '@/app/(auth)/actions';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/dashboard/products', icon: Box },
    { name: 'Purchases', href: '/dashboard/purchases', icon: ReceiptText },
    { name: 'Customers', href: '/dashboard/customers', icon: Users },
    { name: 'Analytics', href: '/dashboard/analytics', icon: PieChart },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function SidebarMobile({ isOpen, onClose }) {
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    // Prevent scrolling on body when sidebar is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    const handleLogout = () => {
        startTransition(() => {
            logout();
        });
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
                onClick={onClose}
            />

            {/* Sidebar Panel */}
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-card border-l border-border shadow-2xl p-6 lg:hidden flex flex-col h-full overflow-y-auto duration-300 animate-in slide-in-from-right">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 flex-shrink-0 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold italic">
                            e
                        </div>
                        <span className="text-xl font-bold tracking-tight">Ecomora</span>
                    </div>
                    <button
                        onClick={onClose}
                        disabled={isPending}
                        className="p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-full transition-colors disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex flex-col gap-2 flex-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive
                                    ? 'bg-foreground text-background'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    } ${isPending ? 'opacity-50 pointer-events-none' : ''}`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-8 border-t border-border pt-6">
                    <button
                        onClick={handleLogout}
                        disabled={isPending}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Keluar...
                            </>
                        ) : (
                            <>
                                <LogOut className="w-5 h-5" />
                                Logout
                            </>
                        )}
                    </button>
                </div>
            </div>
        </>
    );
}
