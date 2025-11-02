import { db } from "@/app/_lib/prisma";
import AddSheetButton from "./_components/add-sheet-button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/app/_components/ui/card";
import SheetCard from "./_components/sheet-card";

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
                        <SheetCard key={sheet.id} sheet={sheet} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default SheetsPage;