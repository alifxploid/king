import {
    Search,
    Upload,
    Download,
    TrendingUp,
    Store,
    MoreHorizontal,
    ArrowRight,
    Watch,
    Headphones,
    Shirt,
    Ghost,
    Package
} from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';

// Map icon strings from DB to Lucide components
const iconMap = {
    'Headphones': Headphones,
    'Shirt': Shirt,
    'Watch': Watch,
    'Package': Package
};

// --- REAL BACKEND DATA FETCHING ---
async function fetchDashboardData(supabase) {
    // Start fetching stats
    const [salesResponse, productsResponse, recentOrdersResponse] = await Promise.all([
        supabase.from('sales').select('total_amount'),
        supabase.from('products').select('*'),
        supabase.from('sales').select(`
            order_number,
            created_at,
            payment_method,
            total_amount,
            status,
            sale_items (
                products ( name, icon )
            )
        `).order('created_at', { ascending: false }).limit(5)
    ]);

    if (salesResponse.error) throw new Error(salesResponse.error.message);
    if (productsResponse.error) throw new Error(productsResponse.error.message);
    if (recentOrdersResponse.error) throw new Error(recentOrdersResponse.error.message);

    const sales = salesResponse.data;
    const products = productsResponse.data;
    const recentOrdersData = recentOrdersResponse.data;

    // Check Empty State
    const isEmpty = sales.length === 0 && products.length === 0;
    if (isEmpty) return null;

    const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.total_amount), 0);
    const totalSalesQuantity = sales.length;
    const totalVolume = products.reduce((sum, p) => sum + Number(p.stock), 0);

    const recentOrders = recentOrdersData.map(order => {
        const firstItem = order.sale_items?.[0]?.products;
        const prodName = firstItem?.name || 'Multiple Items';
        const iconString = firstItem?.icon || 'Package';

        const isComplete = order.status === 'Complete';
        return {
            id: order.order_number,
            name: prodName,
            date: new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
            payment: order.payment_method || '-',
            amount: Number(order.total_amount),
            status: order.status,
            icon: iconMap[iconString] || Package,
            color: isComplete ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400',
            bg: isComplete ? 'bg-green-100 dark:bg-green-950/50' : 'bg-blue-100 dark:bg-blue-950/50'
        };
    });

    const topProducts = products.slice(0, 4).map(p => ({
        name: p.name,
        brand: p.brand || '-',
        stock: p.stock,
        price: Number(p.price),
        icon: iconMap[p.icon] || Package
    }));

    return {
        stats: {
            totalSales: totalSalesQuantity,
            salesGrowth: 12, // Dummy growth for now
            totalVolume: totalVolume,
            volumeGrowth: 5, // Dummy growth for now
            revenue: totalRevenue,
            revenueGrowth: 8 // Dummy growth for now
        },
        recentOrders,
        topProducts
    };
}

// --- MAIN SERVER COMPONENT ---
export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Ambil data backend (server-side) menggunakan Supabase client server
    const data = await fetchDashboardData(supabase);

    return (
        <>
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Halo, {user?.user_metadata?.full_name?.split(' ')[0] || 'Admin'} 👋</h1>
                    <p className="text-sm text-muted-foreground mt-1">Berikut adalah ringkasan penjualan toko Anda hari ini.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative flex-grow sm:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-full bg-muted border-none outline-none ring-2 ring-transparent focus:ring-primary text-sm transition-all shadow-sm"
                            placeholder="Cari produk..." type="text"
                        />
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border hover:bg-muted text-sm font-medium transition-colors">
                            <Upload className="w-4 h-4" />
                            Export
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border hover:bg-muted text-sm font-medium transition-colors">
                            <Download className="w-4 h-4" />
                            Download Laporan
                        </button>
                    </div>
                </div>
            </div>

            {/* --- EMPTY STATE HANDLING --- */}
            {!data ? (
                <div className="flex flex-col items-center justify-center p-12 bg-muted/20 border-2 border-dashed border-border rounded-3xl mt-8">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                        <Ghost className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Belum Ada Data</h3>
                    <p className="text-muted-foreground text-center max-w-sm mb-6">Sepertinya Anda belum memiliki riwayat penjualan atau produk. Mulai tambahkan produk untuk melihat statistik.</p>
                    <Link href="/dashboard/products" className="bg-foreground text-background px-6 py-2.5 rounded-full font-medium hover:bg-foreground/90 transition-colors">
                        Tambah Produk
                    </Link>
                </div>
            ) : (
                <>
                    {/* --- NORMAL STATE --- */}
                    {/* Stats Cards Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">

                        {/* Left Column (Small Cards) */}
                        <div className="lg:col-span-3 flex flex-col gap-6">
                            <div className="bg-muted/30 rounded-2xl p-6 flex flex-col justify-between h-full relative group hover:shadow-md transition-shadow border border-border/50">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-sm text-muted-foreground font-medium mb-1">Total Penjualan</p>
                                        <div className="flex items-center gap-3">
                                            <h2 className="text-3xl font-bold">{data.stats.totalSales.toLocaleString()}</h2>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${data.stats.salesGrowth > 0 ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'}`}>
                                                {data.stats.salesGrowth > 0 ? '+' : ''}{data.stats.salesGrowth}%
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center shadow-sm border border-border">
                                        <TrendingUp className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-border flex justify-between items-center cursor-pointer group-hover:opacity-80">
                                    <span className="text-sm font-medium underline decoration-border underline-offset-4">Lihat Detail Sales</span>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>

                            <div className="bg-muted/30 rounded-2xl p-6 flex flex-col justify-between h-full relative group hover:shadow-md transition-shadow border border-border/50">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-sm text-muted-foreground font-medium mb-1">Volume Stok Produk</p>
                                        <div className="flex items-center gap-3">
                                            <h2 className="text-3xl font-bold">{data.stats.totalVolume.toLocaleString()}</h2>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${data.stats.volumeGrowth > 0 ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'}`}>
                                                {data.stats.volumeGrowth > 0 ? '+' : ''}{data.stats.volumeGrowth}%
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center shadow-sm border border-border">
                                        <Store className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-border flex justify-between items-center cursor-pointer group-hover:opacity-80">
                                    <Link href="/dashboard/products" className="text-sm font-medium underline decoration-border underline-offset-4">Lihat Semua Produk</Link>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        {/* Middle Chart Placeholder */}
                        <div className="lg:col-span-5 bg-muted/30 rounded-2xl p-6 flex flex-col border border-border/50">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium mb-1">Total Pendapatan</p>
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-4xl font-bold">${data.stats.revenue.toLocaleString()}</h2>
                                        <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">+{data.stats.revenueGrowth}%</span>
                                    </div>
                                </div>
                                <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-muted transition-colors border border-border">
                                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="flex gap-4 text-xs font-medium text-muted-foreground mb-4">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-foreground"></span> Total Revenue
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-muted-foreground/30"></span> Total Profit
                                </div>
                            </div>
                            {/* Chart Dummy */}
                            <div className="flex-grow flex items-end justify-between gap-2 sm:gap-4 h-48 px-2 relative opacity-80">
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, i) => (
                                    <div key={month} className="flex flex-col items-center gap-2 w-full group">
                                        <div className="w-full max-w-[50px] flex flex-col items-center gap-1 h-full justify-end">
                                            <div className={`w-full bg-muted-foreground/20 rounded-t-lg h-[${30 + (i * 10)}%]`}></div>
                                            <div className={`w-full bg-foreground rounded-b-xl h-[${60 - (i * 5)}%]`}></div>
                                        </div>
                                        <span className="text-xs font-bold bg-muted text-muted-foreground px-3 py-1 rounded-full group-hover:bg-foreground group-hover:text-background transition-colors">{month}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Pie Chart Placeholder */}
                        <div className="lg:col-span-4 bg-muted/30 rounded-2xl p-6 border border-border/50">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold">Statistik Kategori</h3>
                            </div>
                            <div className="relative flex items-center justify-center h-64 mt-4">
                                <div className="w-48 h-48 rounded-full relative shadow-inner mix-blend-luminosity" style={{ background: 'conic-gradient(var(--foreground) 0% 45%, var(--muted) 45% 65%, var(--border) 65% 85%, var(--background) 85% 100%)' }}>
                                    <div className="absolute inset-4 bg-background rounded-full flex flex-col items-center justify-center shadow-sm">
                                        <span className="text-2xl font-bold">23K</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                        {/* Recent Orders */}
                        <div className="lg:col-span-8 bg-muted/30 rounded-2xl p-6 overflow-hidden border border-border/50">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="font-bold text-lg">Pesanan Terbaru</h3>
                                    <p className="text-sm text-muted-foreground">Pantau riwayat transaksi masuk.</p>
                                </div>
                                <Link href="/dashboard/purchases" className="flex items-center gap-1 text-sm font-medium border border-border px-4 py-2 rounded-full hover:bg-background transition-colors bg-card shadow-sm">
                                    Lihat Semua <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[600px] text-sm text-left">
                                    <thead className="text-xs text-muted-foreground font-medium border-b border-border">
                                        <tr>
                                            <th className="pb-3 pl-2 font-medium">Order Id</th>
                                            <th className="pb-3 font-medium">Produk</th>
                                            <th className="pb-3 font-medium">Tanggal</th>
                                            <th className="pb-3 font-medium">Pembayaran</th>
                                            <th className="pb-3 font-medium">Total</th>
                                            <th className="pb-3 font-medium">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/50">
                                        {data.recentOrders.map((order) => {
                                            const Icon = order.icon;
                                            return (
                                                <tr key={order.id} className="group hover:bg-background transition-colors">
                                                    <td className="py-4 pl-2 font-medium">{order.id}</td>
                                                    <td className="py-4 flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded flex items-center justify-center ${order.bg} ${order.color}`}>
                                                            <Icon className="w-4 h-4" />
                                                        </div>
                                                        {order.name}
                                                    </td>
                                                    <td className="py-4 text-muted-foreground">{order.date}</td>
                                                    <td className="py-4 text-muted-foreground">{order.payment}</td>
                                                    <td className="py-4 font-semibold">${order.amount.toLocaleString()}</td>
                                                    <td className="py-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'In Progress' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' : 'bg-green-100 text-green-600 dark:bg-green-900/30'}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Top Selling Products */}
                        <div className="lg:col-span-4 bg-muted/30 rounded-2xl p-6 border border-border/50">
                            <h3 className="font-bold mb-6">Produk Terlaris</h3>
                            {data.topProducts.map((prod, idx) => {
                                const Icon = prod.icon;
                                return (
                                    <div key={idx} className="bg-background rounded-xl p-4 flex gap-4 items-center shadow-sm border border-border">
                                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                            <Icon className="w-6 h-6 text-foreground" />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-sm">{prod.name}</h4>
                                            <div className="flex justify-between text-xs mt-1">
                                                <span className="text-muted-foreground">Merk: <span className="font-semibold text-foreground">{prod.brand}</span></span>
                                                <span className="text-muted-foreground">{prod.stock} Stok</span>
                                            </div>
                                            <div className="mt-2 font-bold">${prod.price.toLocaleString()}</div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
