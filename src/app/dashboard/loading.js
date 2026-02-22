export default function DashboardLoading() {
    return (
        <div className="flex flex-col gap-6 animate-pulse px-2">
            {/* Header Skeleton */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div className="h-8 bg-muted rounded-md w-40"></div>
                <div className="flex gap-3">
                    <div className="h-10 bg-muted rounded-full w-full sm:w-64"></div>
                    <div className="h-10 bg-muted rounded-full w-28 hidden sm:block"></div>
                </div>
            </div>

            {/* Top Cards Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column (2 small cards) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    <div className="bg-muted/30 rounded-2xl h-48"></div>
                    <div className="bg-muted/30 rounded-2xl h-48"></div>
                </div>

                {/* Middle Chart */}
                <div className="lg:col-span-5 bg-muted/30 rounded-2xl h-[408px]"></div>

                {/* Right Pie Chart */}
                <div className="lg:col-span-4 bg-muted/30 rounded-2xl h-[408px]"></div>
            </div>

            {/* Bottom Section Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8">
                {/* Table skeleton */}
                <div className="lg:col-span-8 bg-muted/30 rounded-2xl h-80"></div>
                {/* Top selling skeleton */}
                <div className="lg:col-span-4 bg-muted/30 rounded-2xl h-80"></div>
            </div>
        </div>
    );
}
