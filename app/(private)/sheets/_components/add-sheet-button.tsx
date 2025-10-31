"use client"

import { Button } from "@/app/_components/ui/button";
import { ArrowDownUp } from "lucide-react";
import { useState } from "react";
import UpsertSheetDialog from "./upsert-sheet-dialog";

const AddSheetButton = () => {
    const [dialogIsOpen, setDialogIsOpen] = useState(false)

    return (
        <>
            <Button className="rounded-full font-bold" onClick={() => setDialogIsOpen(true)}>
                Criar planilha
                <ArrowDownUp />
            </Button>
            <UpsertSheetDialog isOpen={dialogIsOpen} setIsOpen={setDialogIsOpen} />
        </>
    );
}

export default AddSheetButton;