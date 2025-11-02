"use client"

import { Button } from "@/app/_components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/app/_components/ui/tooltip";
import { Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import UpsertSheetDialog from "./upsert-sheet-dialog";
import { Sheet } from "@prisma/client";

interface EditSheetButtonProps {
    sheet: Sheet;
    onOpenChange?: (isOpen: boolean) => void;
}

const EditSheetButton = ({ sheet, onOpenChange }: EditSheetButtonProps) => {
    const [dialogIsOpen, setDialogIsOpen] = useState(false)

    useEffect(() => {
        if (dialogIsOpen) {
            onOpenChange?.(true);
        } else {
            const timeout = setTimeout(() => {
                onOpenChange?.(false);
            }, 100);
            
            return () => clearTimeout(timeout);
        }
    }, [dialogIsOpen, onOpenChange]);

    return (
        <>
            <TooltipProvider>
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
                            onMouseDown={(e) => {
                                e.stopPropagation()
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