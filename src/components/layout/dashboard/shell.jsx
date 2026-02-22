'use client';

import { useState } from 'react';
import { Header } from './header';
import { SidebarMobile } from './sidebar-mobile';

export function DashboardShell({ children, user }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <>
            <Header
                user={user}
                onMenuClick={() => setIsSidebarOpen(true)}
            />
            <SidebarMobile
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content Area */}
            <div className="px-4 md:px-8 flex justify-center">
                <div className="w-full max-w-[1400px] bg-card rounded-3xl shadow-sm p-6 md:p-8 flex flex-col gap-8 transition-colors duration-300 border border-border">
                    <main className="flex flex-col gap-6">
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
