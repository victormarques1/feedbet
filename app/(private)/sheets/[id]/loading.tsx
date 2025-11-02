import { Skeleton } from "@/app/_components/ui/skeleton";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/app/_components/ui/breadcrumb";

const SheetDetailsLoading = () => {
    return (
        <div className="p-6 min-h-screen space-y-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/sheets">Planilhas</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <Skeleton className="h-4 w-32" />
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-3">
                    <Skeleton className="h-8 w-48" />
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-4 w-20" />
                        <span className="text-muted-foreground">•</span>
                        <Skeleton className="h-4 w-16" />
                        <span className="text-muted-foreground">•</span>
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
            </div>

            <div className="rounded-md border">
                <div className="p-4">
                    <div className="grid grid-cols-11 gap-4 py-4 border-b bg-muted/50">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-16" />
                    </div>

                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="grid grid-cols-11 gap-4 py-4 border-b">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-4 w-12" />
                            <Skeleton className="h-4 w-12" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                            <Skeleton className="h-4 w-16" />
                            <div className="flex gap-1">
                                <Skeleton className="h-8 w-8 rounded" />
                                <Skeleton className="h-8 w-8 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="fixed bottom-6 right-6">
                <Skeleton className="h-14 w-14 rounded-full" />
            </div>
        </div>
    );
}

export default SheetDetailsLoading;