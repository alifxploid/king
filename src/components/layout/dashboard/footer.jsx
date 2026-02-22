export function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="w-full px-4 md:px-8 py-6 flex justify-center mt-auto">
            <div className="w-full max-w-[1400px] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                <p>&copy; {year} Ecomora Dashboard. All rights reserved.</p>
                <div className="flex items-center gap-4">
                    <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
