'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import {
    Menu,
    LayoutDashboard,
    Box,
    ReceiptText,
    Users,
    PieChart,
    Settings,
    UserCircle,
    LogOut,
    Loader2
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTransition } from 'react';
import { logout } from '@/app/(auth)/actions';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/dashboard/products', icon: Box },
    { name: 'Purchases', href: '/dashboard/purchases', icon: ReceiptText },
    { name: 'Customers', href: '/dashboard/customers', icon: Users },
    { name: 'Analytics', href: '/dashboard/analytics', icon: PieChart },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function Header({ onMenuClick, user }) {
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    // Safely extract user information
    const userEmail = user?.email || 'Unknown User';
    const userName = user?.user_metadata?.full_name || userEmail.split('@')[0];
    const avatarUrl = user?.user_metadata?.avatar_url;

    const handleLogout = () => {
        startTransition(() => {
            logout();
        });
    };

    return (
        <div className="px-4 md:px-8 pt-6 pb-6 flex justify-center sticky top-0 z-40">
            <nav className="w-full max-w-[1400px] bg-card rounded-3xl shadow-sm px-6 py-4 border border-border">
                <div className="flex justify-between items-center gap-4 lg:gap-6">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 flex-shrink-0 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold italic">
                            e
                        </div>
                        <span className="text-xl font-bold tracking-tight">Ecomora</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center justify-center gap-1 mx-auto">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${isActive
                                        ? 'bg-foreground text-background'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Profile & Mobile Toggle */}
                    <div className="flex items-center gap-3 min-w-max">
                        <ThemeToggle />

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center gap-3 min-w-max outline-none p-1 rounded-md hover:bg-muted transition-colors group">
                                    {avatarUrl ? (
                                        <img
                                            alt={userName}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-background shadow-sm"
                                            src={avatarUrl}
                                        />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center border-2 border-background shadow-sm group-hover:bg-accent transition-colors">
                                            <UserCircle className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
                                        </div>
                                    )}
                                    <div className="hidden md:flex flex-col text-left">
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm font-semibold max-w-[120px] truncate group-hover:text-foreground transition-colors">{userName}</span>
                                        </div>
                                        <span className="text-[10px] text-muted-foreground truncate max-w-[120px] group-hover:text-foreground transition-colors">
                                            {userEmail}
                                        </span>
                                    </div>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 mt-2">
                                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    disabled={isPending}
                                    onClick={handleLogout}
                                    className="text-red-600 focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-950/30 cursor-pointer"
                                >
                                    {isPending ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            <span>Keluar...</span>
                                        </>
                                    ) : (
                                        <>
                                            <LogOut className="w-4 h-4 mr-2" />
                                            <span>Logout</span>
                                        </>
                                    )}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Mobile Hamburger Toggle */}
                        <button
                            className="p-2 lg:hidden text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors"
                            onClick={onMenuClick}
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </nav>
        </div>
    );
}
