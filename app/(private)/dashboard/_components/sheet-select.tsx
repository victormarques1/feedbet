"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { Sheet } from "@prisma/client";

interface SheetSelectProps {
    sheets: Sheet[];
    selectedSheetId: string | null;
    onSheetChange: (sheetId: string) => void;
}

const SheetSelect = ({ sheets, selectedSheetId, onSheetChange }: SheetSelectProps) => {
    return (
        <Select value={selectedSheetId || undefined} onValueChange={onSheetChange}>
            <SelectTrigger className="w-full sm:w-[200px] bg-primary !text-white rounded-full !font-semibold">
                <SelectValue placeholder="Planilhas" />
            </SelectTrigger>
            <SelectContent>
                {sheets.map((sheet) => (
                    <SelectItem key={sheet.id} value={sheet.id}>
                        {sheet.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default SheetSelect;