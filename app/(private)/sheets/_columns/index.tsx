"use client";

import { Bet } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import BetResultBadge from "../_components/bet-result-badge";
import { PencilIcon, TrashIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";

export const sheetColumns: ColumnDef<Bet>[] = [
  {
    accessorKey: "date",
    header: "Data",
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      const formattedDate = date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
      return <span className="text-muted-foreground">{formattedDate}</span>;
    }
  },
  {
    accessorKey: "competition",
    header: "Competição"
  },
  {
    accessorKey: "homeTeam",
    header: "Mandante"
  },
  {
    accessorKey: "awayTeam",
    header: "Visitante"
  },
  {
    accessorKey: "athlete",
    header: "Atleta"
  },
  {
    accessorKey: "market",
    header: "Mercado"
  },
  {
    accessorKey: "stake",
    header: "Stake"
  },
  {
    accessorKey: "odd",
    header: "Odd"
  },
  {
    accessorKey: "result",
    header: "Resultado",
    cell: ({ row: { original: bet } }) => <BetResultBadge bet={bet} />
  },
  {
    accessorKey: "profit",
    header: "Lucro"
  },
  {
    accessorKey: "actions",
    header: "Ações",
    cell: () => {
      return (
        <div>
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <TrashIcon />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <PencilIcon />
          </Button>
        </div>
      )
    }
  }
];