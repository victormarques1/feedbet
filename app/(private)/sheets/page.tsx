import { db } from "@/app/_lib/prisma";
import AddSheetButton from "./_components/add-sheet-button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/_components/ui/card";
import { Badge } from "@/app/_components/ui/badge";
import { Calendar, TrendingUp } from "lucide-react";
import { getBadgeVariant, getHoverBorderColor, translateMonth, translateSport } from "@/app/_lib/utils";
import Link from "next/link";
import EditSheetButton from "./_components/edit-sheet-button";

const SheetsPage = async () => {
    const session = await getServerSession(authOptions);

    if (!session) {
        return redirect("/login");
    }

    const sheets = await db.sheet.findMany({
        include: {
            _count: {
                select: { bets: true }
            }
        }
    });

    return (
        <div className="p-6 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">Planilhas</h1>

                <AddSheetButton />
            </div>

            {sheets.length === 0 ? (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <p className="text-center text-gray-500 mb-2">Nenhuma planilha encontrada.</p>
                        <p className="text-sm text-gray-400">Adicione uma nova planilha para começar.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sheets.map(sheet => (
                        <Card
                            key={sheet.id}
                            className={`${getHoverBorderColor(sheet.sport)} transition-colors h-full group`}
                        >
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <Link href={`/sheets/${sheet.id}`} className="space-y-1 flex-1 cursor-pointer">
                                        <CardTitle className="text-xl">
                                            {sheet.name}
                                        </CardTitle>
                                        <CardDescription className="flex items-center gap-2">
                                            <Calendar className="h-3 w-3" />
                                            {translateMonth(sheet.month)}
                                        </CardDescription>
                                    </Link>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={getBadgeVariant(sheet.sport)}>
                                            {translateSport(sheet.sport)}
                                        </Badge>
                                        <EditSheetButton sheet={sheet} />
                                    </div>
                                </div>
                            </CardHeader>
                            <Link href={`/sheets/${sheet.id}`}>
                                <CardContent className="cursor-pointer">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Total de apostas</span>
                                        <span className="font-semibold flex items-center gap-1">
                                            <TrendingUp className="h-4 w-4 text-primary" />
                                            {sheet._count.bets}
                                        </span>
                                    </div>
                                </CardContent>
                            </Link>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SheetsPage;