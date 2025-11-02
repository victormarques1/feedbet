import { DataTable } from "@/app/_components/ui/data-table";
import { sheetColumns } from "../_columns";
import AddBetButton from "../_components/add-bet-button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/app/_lib/prisma";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/app/_components/ui/breadcrumb";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { translateMonth, translateSport } from "@/app/_lib/utils";

interface SheetDetailsPageProps {
    params: {
        id: string;
    };
}

const SheetDetailsPage = async ({ params }: SheetDetailsPageProps) => {
    const session = await getServerSession(authOptions);

    if (!session) {
        return redirect("/login");
    }

    const sheet = await db.sheet.findUnique({
        where: {
            id: params.id
        },
        include: {
            bets: {
                orderBy: {
                    date: 'asc'
                }
            }
        }
    });

    if (!sheet) {
        notFound();
    }

    return (
        <div className="p-6 min-h-screen space-y-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/sheets">Planilhas</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage className="text-primary">{sheet.name}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold">{sheet.name}</h1>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-3">
                            <span>
                                {translateSport(sheet.sport)}
                            </span>
                            <span>•</span>
                            <Calendar className="h-4 w-4" />
                            <span>{translateMonth(sheet.month)}</span>
                            <span>•</span>
                            <span>
                                {sheet.bets.length} {sheet.bets.length === 1 ? 'aposta' : 'apostas'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <DataTable columns={sheetColumns} data={sheet.bets} />

            <AddBetButton sheetId={sheet.id} />
        </div>
    );
}

export default SheetDetailsPage;