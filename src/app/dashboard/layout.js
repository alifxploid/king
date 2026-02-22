import { DashboardShell } from "@/components/layout/dashboard/shell";
import { Footer } from "@/components/layout/dashboard/footer";
import { createClient } from "@/utils/supabase/server";

export default async function DashboardLayout({ children }) {
    const supabase = await createClient();

    // We already know user is authenticated because of proxy.js, 
    // but we need their data for the UI.
    const { data: { user }, error } = await supabase.auth.getUser();

    return (
        <div className="min-h-screen flex flex-col pt-0 pb-8 bg-background text-foreground transition-colors duration-300">
            {/* Pass user to the client shell */}
            <DashboardShell user={user}>
                {children}
            </DashboardShell>
            <Footer />
        </div>
    );
}
