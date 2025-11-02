"use client"

import { Button } from "@/app/_components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/app/_components/ui/tooltip";
import { Pencil } from "lucide-react";
import { useState } from "react";
import UpsertSheetDialog from "./upsert-sheet-dialog";
import { Sheet } from "@prisma/client";

interface EditSheetButtonProps {
    sheet: Sheet;
}

const EditSheetButton = ({ sheet }: EditSheetButtonProps) => {
    const [dialogIsOpen, setDialogIsOpen] = useState(false)

    return (
        <>
            <TooltipProvider delayDuration={200}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 p-0 rounded-full"
                            onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setDialogIsOpen(true)
                            }}
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Editar planilha</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <UpsertSheetDialog
                isOpen={dialogIsOpen}
                setIsOpen={setDialogIsOpen}
                defaultValues={{
                    id: sheet.id,
                    name: sheet.name,
                    sport: sheet.sport,
                    month: sheet.month
                }}
            />
        </>
    );
}

export default EditSheetButton;