"use client"

import { Button } from "@/app/_components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/app/_components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/app/_components/ui/tooltip";
import { Bet } from "@prisma/client";
import { Loader2, TrashIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { deleteBet } from "@/app/_actions/delete-bet";

interface DeleteBetButtonProps {
    bet: Bet;
}

const DeleteBetButton = ({ bet }: DeleteBetButtonProps) => {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        try {
            setIsDeleting(true);
            
            await deleteBet({
                betId: bet.id,
                sheetId: bet.sheetId
            });

            toast.success("Aposta excluída com sucesso!");
        } catch (error) {
            console.error(error);
            toast.error("Erro ao excluir aposta");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <AlertDialog>
            <TooltipProvider delayDuration={300}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                                aria-label="Excluir aposta"
                                disabled={isDeleting}
                            >
                                {isDeleting ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <TrashIcon className="h-4 w-4" />
                                )}
                            </Button>
                        </AlertDialogTrigger>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Excluir aposta</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Excluir aposta</AlertDialogTitle>
                    <AlertDialogDescription>
                        Tem certeza que deseja excluir esta aposta? Esta ação não pode ser desfeita.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-red-600 text-destructive-foreground hover:bg-red-500/90"
                    >
                        Excluir
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default DeleteBetButton;