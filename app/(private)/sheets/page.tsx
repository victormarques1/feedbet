import { Button } from "@/app/_components/ui/button";
import { DataTable } from "@/app/_components/ui/data-table";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/app/_components/ui/select";
import { ArrowDownUp } from "lucide-react";
import { sheetColumns } from "./_columns";
import { db } from "@/app/_lib/prisma";

const SheetsPage = async () => {
    const sheets = await db.sheet.findMany({});
    console.log(sheets)
    const bets = await db.bet.findMany({})

    return (
        <div className="p-6 h-screen">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">Planilhas</h1>

                <div className="flex flex-col md:flex-row gap-4">
                    <Select>
                        <SelectTrigger className="w-full md:w-[150px] rounded-full">
                            <SelectValue placeholder="Esporte" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Fruits</SelectLabel>
                                <SelectItem value="apple">Apple</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>

                    <Select>
                        <SelectTrigger className="w-full md:w-[150px] rounded-full">
                            <SelectValue placeholder="Mês" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Fruits</SelectLabel>
                                <SelectItem value="apple">Apple</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>

                    <Button className="rounded-full font-bold">
                        Adicionar Planilha
                        <ArrowDownUp />
                    </Button>
                </div>
            </div>
            
            <DataTable columns={sheetColumns} data={bets} />
        </div>
    );
}

export default SheetsPage;