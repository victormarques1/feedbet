"use client";

import { Bet } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import BetResultBadge from "../_components/bet-result-badge";
import { TrashIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/app/_components/ui/tooltip";
import EditBetButton from "../_components/edit-bet-button";

export const sheetColumns: ColumnDef<Bet>[] = [
	{
		accessorKey: "date",
		header: () => <span className="text-muted-foreground">Data</span>,
		cell: ({ row }) => {
			const date = new Date(row.getValue("date"));
			const formattedDate = date.toLocaleDateString("pt-BR", {
				day: "2-digit",
				month: "2-digit",
				year: "numeric",
			});
			return <span className="text-muted-foreground">{formattedDate}</span>;
		},
	},
	{
		accessorKey: "competition",
		header: () => <span className="text-muted-foreground">Competição</span>,
	},
	{
		accessorKey: "homeTeam",
		header: () => <span className="text-muted-foreground">Mandante</span>,
	},
	{
		accessorKey: "awayTeam",
		header: () => <span className="text-muted-foreground">Visitante</span>,
	},
	{
		accessorKey: "athlete",
		header: () => <span className="text-muted-foreground">Atleta</span>,
		cell: ({ row }) => {
			const athlete = row.getValue("athlete");
			return athlete ? (
				<span>{athlete as string}</span>
			) : (
				<span className="text-muted-foreground italic">-</span>
			);
		},
	},
	{
		accessorKey: "market",
		header: () => <span className="text-muted-foreground">Mercado</span>,
	},
	{
		accessorKey: "stake",
		header: () => <span className="text-muted-foreground">Stake</span>,
		cell: ({ row }) => {
			return <span>{row.getValue("stake")}u</span>;
		},
	},
	{
		accessorKey: "odd",
		header: () => <span className="text-muted-foreground">Odd</span>,
	},
	{
		accessorKey: "result",
		header: () => <span className="text-muted-foreground">Resultado</span>,
		cell: ({ row: { original: bet } }) => <BetResultBadge bet={bet} />,
	},
	{
		accessorKey: "profit",
		header: () => <span className="text-muted-foreground">Lucro</span>,
		cell: ({ row }) => {
			const profit = parseFloat(row.getValue("profit"));

			if (profit === 0) {
				return <span className="text-gray-400">0u</span>;
			}

			if (profit > 0) {
				return (
					<div className="flex items-center gap-1 text-green-500 font-semibold">
						<TrendingUp className="h-4 w-4" />
						<span>+{profit.toFixed(2).replace(".", ",")}u</span>
					</div>
				);
			}

			return (
				<div className="flex items-center gap-1 text-red-500 font-semibold">
					<TrendingDown className="h-4 w-4" />
					<span>{profit.toFixed(2).replace(".", ",")}u</span>
				</div>
			);
		},
	},
	{
		accessorKey: "actions",
		header: "",
		cell: ({ row: { original: bet } }) => {
			return (
				<div className="flex gap-1">
					<EditBetButton bet={bet} />
					<TooltipProvider delayDuration={300}>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 text-muted-foreground"
								>
									<TrashIcon className="h-4 w-4" />
								</Button>
							</TooltipTrigger>
							<TooltipContent>
								<p>Excluir aposta</p>
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</div>
			);
		},
	},
];