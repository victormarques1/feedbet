"use client"

import { Button } from "@/app/_components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/app/_components/ui/tooltip";
import { Bet } from "@prisma/client";
import { PencilIcon } from "lucide-react";
import { useState } from "react";
import UpsertBetSheet from "./upsert-bet-sheet";

interface EditBetButtonProps {
    bet: Bet;
}

const EditBetButton = ({ bet }: EditBetButtonProps) => {
    const [sheetIsOpen, setSheetIsOpen] = useState(false);

    return (
        <>
            <TooltipProvider delayDuration={300}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                            aria-label="Editar aposta"
                            onClick={() => setSheetIsOpen(true)}
                        >
                            <PencilIcon className="h-4 w-4" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Editar aposta</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <UpsertBetSheet
                isOpen={sheetIsOpen}
                setIsOpen={setSheetIsOpen}
                sheetId={bet.sheetId}
                defaultValues={{
                    id: bet.id,
                    date: bet.date,
                    competition: bet.competition,
                    homeTeam: bet.homeTeam,
                    awayTeam: bet.awayTeam,
                    athlete: bet.athlete || undefined,
                    market: bet.market,
                    stake: Number(bet.stake),
                    odd: Number(bet.odd),
                    result: bet.result,
                }}
            />
        </>
    );
}

export default EditBetButton;