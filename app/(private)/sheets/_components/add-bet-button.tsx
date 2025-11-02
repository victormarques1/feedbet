"use client"

import { Button } from "@/app/_components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import UpsertBetSheet from "./upsert-bet-sheet";

interface AddBetButtonProps {
    sheetId: string;
}

const AddBetButton = ({ sheetId }: AddBetButtonProps) => {
    const [sheetIsOpen, setSheetIsOpen] = useState(false)

    return (
        <>
            <div className="fixed bottom-6 right-6 group z-50" onClick={() => setSheetIsOpen(true)}>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-14 flex items-center
                       rounded-full bg-primary/10 pr-[70px] pl-6 text-sm text-white font-medium shadow-lg border-l border-y border-primary
                       transition-all duration-300 ease-out whitespace-nowrap origin-right
                       scale-x-0 opacity-0
                       group-hover:scale-x-100 group-hover:opacity-100"
                >
                    Adicionar bet
                </span>
                <Button
                    size="icon"
                    className="h-14 w-14 rounded-full border-primary shadow-lg hover:bg-primary relative z-10 overflow-hidden"
                    aria-label="Adicionar bet"
                >
                    <Plus className="h-6 w-6 relative z-10" />
                </Button>
            </div>
            <UpsertBetSheet isOpen={sheetIsOpen} setIsOpen={setSheetIsOpen} sheetId={sheetId} />
        </>
    );
}

export default AddBetButton;