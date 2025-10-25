import { Badge } from "@/app/_components/ui/badge";
import { Bet, BetResult } from "@prisma/client"
import { CircleIcon } from "lucide-react";

interface BetResultBadgeProps {
    bet: Bet;
}

const BetResultBadge = ({ bet }: BetResultBadgeProps) => {
    if (bet.result === BetResult.GREEN) {
        return (
            <Badge className="bg-primary/10 text-primary font-bold hover:bg-primary/10">
                <CircleIcon className="mr-2 fill-primary" size={10} />
                Ganho
            </Badge>
        )
    }
    if (bet.result === BetResult.RED) {
        return (
            <Badge className="bg-danger/10 text-danger font-bold hover:bg-danger/10">
                <CircleIcon className="mr-2 fill-danger" size={10} />
                Perdido
            </Badge>
        )
    }
    return (
        <Badge className="bg-muted hover:bg-muted text-gray-300 font-bold">
            <CircleIcon className="mr-2 fill-gray-300" size={10} />
            Reembolso
        </Badge>
    )
}

export default BetResultBadge;