"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/_components/ui/card";
import { Badge } from "@/app/_components/ui/badge";
import { Calendar, TrendingUp, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Sheet } from "@prisma/client";
import { getBadgeVariant, getHoverBorderColor, translateMonth, translateSport } from "@/app/_lib/utils";
import EditSheetButton from "./edit-sheet-button";

interface SheetCardProps {
    sheet: Sheet & {
        _count: {
            bets: number;
        };
    };
}

const SheetCard = ({ sheet }: SheetCardProps) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const handleNavigation = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).closest('button')) {
            return;
        }

        startTransition(() => {
            router.push(`/sheets/${sheet.id}`);
        });
    };

    return (
        <Card
            className={`${getHoverBorderColor(sheet.sport)} transition-colors h-full group relative cursor-pointer`}
            onClick={handleNavigation}
        >
            {isPending && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
            
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                        <CardTitle className="text-xl hover:text-primary transition-colors">
                            {sheet.name}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            {translateMonth(sheet.month)}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 relative z-20">
                        <Badge variant={getBadgeVariant(sheet.sport)}>
                            {translateSport(sheet.sport)}
                        </Badge>
                        <EditSheetButton sheet={sheet} />
                    </div>
                </div>
            </CardHeader>
            
            <CardContent>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total de apostas</span>
                    <span className="font-semibold flex items-center gap-1">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        {sheet._count.bets}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
};

export default SheetCard;