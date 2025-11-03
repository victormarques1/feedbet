"use client";

import { Button } from "@/app/_components/ui/button";
import { Card, CardContent, CardTitle } from "@/app/_components/ui/card";
import { Separator } from "@/app/_components/ui/separator";
import { Progress } from "@/app/_components/ui/progress";
import { FileText, PiggyBank, Store, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { ChartConfig, ChartContainer } from "@/app/_components/ui/chart";
import { Pie, PieChart } from "recharts";
import { useState, useEffect } from "react";
import { getSheetStats, SheetStats } from "@/app/_actions/get-sheet-stats";
import { Sheet } from "@prisma/client";
import { toast } from "sonner";
import { Skeleton } from "@/app/_components/ui/skeleton";
import SheetSelect from "./sheet-select";

interface DashboardClientProps {
    sheets: Sheet[];
}

// TODO: Adicionar cache para manter os dados da planilha ao sair e voltar

const DashboardClient = ({ sheets }: DashboardClientProps) => {
    const [selectedSheetId, setSelectedSheetId] = useState<string | null>(
        sheets.length > 0 ? sheets[0].id : null
    );
    const [stats, setStats] = useState<SheetStats | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!selectedSheetId) return;

        const loadStats = async () => {
            try {
                setIsLoading(true);
                const data = await getSheetStats(selectedSheetId);
                setStats(data);
            } catch (error) {
                console.error(error);
                toast.error("Erro ao carregar estatísticas");
            } finally {
                setIsLoading(false);
            }
        };

        loadStats();
    }, [selectedSheetId]);

    const chartData = stats ? [
        { status: "ganhas", value: Math.round(stats.winRate), fill: "hsl(var(--primary))" },
        { status: "perdidas", value: Math.round(stats.lossRate), fill: "hsl(2, 92%, 57%)" },
        { status: "reembolso", value: Math.round(stats.refundRate), fill: "hsl(var(--foreground))" },
    ] : [];

    const chartConfig = {
        value: { label: "Apostas" },
        ganhas: { label: "Ganhas", color: "hsl(var(--primary))" },
        perdidas: { label: "Perdidas", color: "hsl(2, 92%, 57%)" },
        reembolso: { label: "Reembolso", color: "hsl(var(--foreground))" },
    } satisfies ChartConfig;

    if (sheets.length === 0) {
        return (
            <div className="p-4 md:p-6 min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h2 className="text-2xl font-bold">Nenhuma planilha encontrada</h2>
                    <p className="text-muted-foreground">Crie uma planilha para ver suas estatísticas</p>
                    <Button>Criar planilha</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-6 min-h-screen">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <Button variant="ghost">
                    Relatório IA
                    <FileText className="h-4 w-4" />
                </Button>
            </div>

            {isLoading ? (
                <DashboardSkeleton />
            ) : stats ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
                    {/* Lado Esquerdo - 70% */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Card Principal de Lucro */}
                        <Card className="rounded-2xl bg-darkGreen">
                            <CardContent className="flex flex-col py-6 md:py-8">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="p-3 bg-black rounded-lg">
                                        <Wallet className="h-4 w-4" />
                                    </div>
                                    <span className="text-sm md:text-base text-muted-foreground">Lucro Total</span>
                                </div>
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <span className="text-2xl md:text-3xl font-semibold">
                                        <strong className={stats.totalProfit >= 0 ? "text-primary" : "text-danger"}>
                                            {stats.totalProfit >= 0 ? "+" : ""}
                                        </strong> {stats.totalProfit.toFixed(2)} unidades
                                    </span>
                                    <SheetSelect
                                        sheets={sheets}
                                        selectedSheetId={selectedSheetId}
                                        onSheetChange={setSelectedSheetId}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Cards de Estatísticas */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                            <Card className="rounded-2xl bg-muted/25">
                                <CardContent className="py-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="p-3 bg-muted rounded-lg">
                                            <PiggyBank className="h-4 w-4" />
                                        </div>
                                        <span className="text-xs md:text-sm text-muted-foreground">Total investido</span>
                                    </div>
                                    <span className="text-xl md:text-2xl font-semibold">
                                        {stats.totalInvested.toFixed(2)} unidades
                                    </span>
                                </CardContent>
                            </Card>

                            <Card className="rounded-2xl">
                                <CardContent className="py-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="p-3 bg-primary/10 text-primary rounded-lg">
                                            <TrendingUp className="h-4 w-4" />
                                        </div>
                                        <span className="text-xs md:text-sm text-muted-foreground">Maior lucro</span>
                                    </div>
                                    <span className="text-lg md:text-2xl font-semibold truncate">
                                        {stats.mostProfitableMarket?.market || "N/A"}
                                    </span>
                                </CardContent>
                            </Card>

                            <Card className="rounded-2xl">
                                <CardContent className="py-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="p-3 bg-danger/10 text-danger rounded-lg">
                                            <TrendingDown className="h-4 w-4" />
                                        </div>
                                        <span className="text-xs md:text-sm text-muted-foreground">Maior prejuízo</span>
                                    </div>
                                    <span className="text-lg md:text-2xl font-semibold truncate">
                                        {stats.leastProfitableMarket?.market || "N/A"}
                                    </span>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Seção de Gráficos e Competições */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
                            {/* Donut Chart */}
                            <div className="md:col-span-4">
                                <Card className="rounded-2xl h-full">
                                    <CardContent className="py-6 space-y-4">
                                        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[200px]">
                                            <PieChart>
                                                <Pie
                                                    data={chartData}
                                                    dataKey="value"
                                                    nameKey="status"
                                                    innerRadius={60}
                                                    strokeWidth={5}
                                                />
                                            </PieChart>
                                        </ChartContainer>

                                        <Separator />

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-primary" />
                                                <span className="text-sm text-muted-foreground">Ganhas</span>
                                            </div>
                                            <span className="font-semibold">{Math.round(stats.winRate)}%</span>
                                        </div>
                                        <Progress variant="primary" value={stats.winRate} className="h-2 bg-muted/50" />

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-danger" />
                                                <span className="text-sm text-muted-foreground">Perdidas</span>
                                            </div>
                                            <span className="font-semibold">{Math.round(stats.lossRate)}%</span>
                                        </div>
                                        <Progress variant="danger" value={stats.lossRate} className="h-2 bg-muted/50" />

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-foreground" />
                                                <span className="text-sm text-muted-foreground">Reembolso</span>
                                            </div>
                                            <span className="font-semibold">{Math.round(stats.refundRate)}%</span>
                                        </div>
                                        <Progress variant="muted" value={stats.refundRate} className="h-2 bg-muted/50" />
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Competições */}
                            <div className="md:col-span-8">
                                <Card className="rounded-2xl h-full">
                                    <CardContent className="py-6">
                                        <CardTitle className="text-lg md:text-xl mb-4">Apostas por competição</CardTitle>
                                        <Separator className="mb-6" />

                                        <div className="space-y-6">
                                            {stats.competitionStats.length > 0 ? (
                                                stats.competitionStats.map((comp) => (
                                                    <div key={comp.competition}>
                                                        <div className="flex items-center justify-between font-semibold mb-2">
                                                            <span className="text-sm md:text-base">{comp.competition}</span>
                                                            <span className="text-sm md:text-base">{Math.round(comp.percentage)}%</span>
                                                        </div>
                                                        <Progress variant="muted" value={comp.percentage} className="bg-muted/50 h-2 mb-2" />
                                                        <div className="flex items-center gap-3 text-xs md:text-sm">
                                                            <span className="text-muted-foreground">{comp.count} apostas</span>
                                                            <span className={comp.profit >= 0 ? "text-primary/70 font-medium" : "text-danger/70 font-medium"}>
                                                                {comp.profit >= 0 ? "+" : ""}{comp.profit.toFixed(2)}u
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="text-center text-muted-foreground">Nenhuma competição encontrada</p>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>

                    {/* Lado Direito - Mercados */}
                    <div className="lg:col-span-4">
                        <Card className="rounded-2xl h-full">
                            <CardContent className="py-6">
                                <div className="flex items-center justify-between mb-6">
                                    <CardTitle className="text-lg md:text-xl">Mercados</CardTitle>
                                    <span className="text-xs text-muted-foreground">Top 10</span>
                                </div>
                                <Separator className="mb-6" />

                                <div className="space-y-6">
                                    {stats.marketStats.length > 0 ? (
                                        stats.marketStats.map((market) => (
                                            <div key={market.market}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex gap-3 items-center flex-1">
                                                        <div className={`p-3 md:p-4 rounded-xl flex-shrink-0 ${market.profit >= 0 ? "bg-primary/10 text-primary" : "bg-danger/10 text-danger"
                                                            }`}>
                                                            <Store className="h-4 w-4 md:h-5 md:w-5" />
                                                        </div>
                                                        <div className="flex flex-col min-w-0">
                                                            <span className="font-semibold text-sm md:text-base truncate">{market.market}</span>
                                                            <span className="text-xs md:text-sm text-muted-foreground">{market.count} apostas</span>
                                                        </div>
                                                    </div>
                                                    <span className={`font-bold text-sm md:text-base ml-2 ${market.profit >= 0 ? "text-primary" : "text-danger"
                                                        }`}>
                                                        {market.profit >= 0 ? "+" : ""}{market.profit.toFixed(2)}u
                                                    </span>
                                                </div>
                                                <Separator className="mt-6" />
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-center text-muted-foreground">Nenhum mercado encontrado</p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

const DashboardSkeleton = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-8 space-y-6">
            <Skeleton className="h-40 rounded-2xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Skeleton className="h-32 rounded-2xl" />
                <Skeleton className="h-32 rounded-2xl" />
                <Skeleton className="h-32 rounded-2xl" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <Skeleton className="md:col-span-4 h-96 rounded-2xl" />
                <Skeleton className="md:col-span-8 h-96 rounded-2xl" />
            </div>
        </div>
        <div className="lg:col-span-4">
            <Skeleton className="h-full rounded-2xl" />
        </div>
    </div>
);

export default DashboardClient;