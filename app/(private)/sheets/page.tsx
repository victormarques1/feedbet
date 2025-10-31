import { DataTable } from "@/app/_components/ui/data-table";
import { sheetColumns } from "./_columns";
import { db } from "@/app/_lib/prisma";
import AddSheetButton from "./_components/add-sheet-button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";

const SheetsPage = async () => {
    const session = await getServerSession(authOptions);

    if (!session) {
        return redirect("/login");
    }

    const sheets = await db.sheet.findMany({});
    const bets = await db.bet.findMany({})

    return (
        <div className="p-6 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">Planilhas</h1>

                <div className="flex flex-col md:flex-row gap-4">

                    <AddSheetButton />
                </div>
            </div>

            <Tabs defaultValue={sheets.length > 0 ? sheets[0].id : ""}>
                <TabsList className="w-full md:w-fit overflow-y-hidden overflow-x-auto justify-start scrollbar-hide bg-dark border gap-2">
                    {sheets.map((sheet) => {
                        return (
                            <TabsTrigger key={sheet.id} value={sheet.id} className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-sm hover:bg-primary/10 hover:text-gray-200 hover:shadow-sm">
                                {sheet.name}
                            </TabsTrigger>
                        );
                    })}
                </TabsList>
                {sheets.map((sheet) => (
                    <TabsContent key={sheet.id} value={sheet.id}>

                        <DataTable columns={sheetColumns} data={bets.filter(bet => bet.sheetId === sheet.id)} />
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}

export default SheetsPage;