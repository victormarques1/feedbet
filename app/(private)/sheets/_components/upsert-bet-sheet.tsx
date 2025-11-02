"use client"

import { Button } from "@/app/_components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/app/_components/ui/form";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/app/_components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { Input } from "@/app/_components/ui/input";
import { Calendar } from "@/app/_components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/app/_components/ui/popover";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BetResult } from "@prisma/client";
import { toast } from "sonner";
import { useEffect, useMemo } from "react";
import { upsertBet } from "@/app/_actions/upsert-bet";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/app/_lib/utils";

interface UpsertBetSheetProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    sheetId: string;
    defaultValues?: {
        id: string;
        date: Date;
        competition: string;
        homeTeam: string;
        awayTeam: string;
        athlete?: string;
        market: string;
        stake: number;
        odd: number;
        result: BetResult;
    };
}

const upsertBetSchema = z.object({
    id: z.string().uuid().optional(),
    date: z.date({
        error: "Informe a data da aposta",
    }),
    competition: z.string().min(1, "A competição é obrigatória."),
    homeTeam: z.string().min(1, "O time da casa é obrigatório."),
    awayTeam: z.string().min(1, "O time visitante é obrigatório."),
    athlete: z.string().optional().or(z.literal("")),
    market: z.string().min(1, "O mercado é obrigatório."),
    stake: z
        .string()
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
            message: "Valor inválido",
        }),
    odd: z
        .string()
        .refine((val) => !isNaN(Number(val)) && Number(val) > 1, {
            message: "Odd inválida",
        }),
    result: z.enum(BetResult, {
        error: "Selecione um resultado válido."
    }),
});

type FormSchema = z.infer<typeof upsertBetSchema>

const calculateProfit = (stake: string, odd: string, result: BetResult): number => {
    const stakeValue = Number(stake);
    const oddValue = Number(odd);

    switch (result) {
        case BetResult.GREEN:
            return stakeValue * (oddValue - 1);
        case BetResult.RED:
            return -stakeValue;
        case BetResult.VOID:
            return 0;
        default:
            return 0;
    }
}

const UpsertBetSheet = ({ isOpen, setIsOpen, sheetId, defaultValues }: UpsertBetSheetProps) => {
    const form = useForm<FormSchema>({
        resolver: zodResolver(upsertBetSchema),
        defaultValues: defaultValues ? {
            id: defaultValues.id,
            date: defaultValues.date,
            competition: defaultValues.competition,
            homeTeam: defaultValues.homeTeam,
            awayTeam: defaultValues.awayTeam,
            athlete: defaultValues.athlete || "",
            market: defaultValues.market,
            stake: defaultValues.stake.toString(),
            odd: defaultValues.odd.toString(),
            result: defaultValues.result,
        } : {
            date: new Date(),
            competition: "",
            homeTeam: "",
            awayTeam: "",
            athlete: "",
            market: "",
            stake: "",
            odd: "",
            result: undefined,
        },
    })

    useEffect(() => {
        if (defaultValues) {
            form.reset({
                id: defaultValues.id,
                date: defaultValues.date,
                competition: defaultValues.competition,
                homeTeam: defaultValues.homeTeam,
                awayTeam: defaultValues.awayTeam,
                athlete: defaultValues.athlete || "",
                market: defaultValues.market,
                stake: defaultValues.stake.toString(),
                odd: defaultValues.odd.toString(),
                result: defaultValues.result,
            });
        }
    }, [defaultValues, form]);

    const stake = form.watch("stake");
    const odd = form.watch("odd");
    const result = form.watch("result");

    const calculatedProfit = useMemo(() => {
        if (!stake || !odd || !result) return 0;
        return calculateProfit(stake, odd, result);
    }, [stake, odd, result]);

    const onSubmit = async (data: FormSchema) => {
        try {
            const profit = calculateProfit(data.stake, data.odd, data.result);

            await upsertBet({
                id: data.id,
                sheetId,
                date: data.date,
                competition: data.competition,
                homeTeam: data.homeTeam,
                awayTeam: data.awayTeam,
                athlete: data.athlete || undefined,
                market: data.market,
                stake: Number(data.stake),
                odd: Number(data.odd),
                result: data.result,
                profit
            });

            toast.success(
                data.id
                    ? "Aposta atualizada com sucesso!"
                    : "Aposta adicionada com sucesso!"
            );

            setIsOpen(false);
            form.reset();
        } catch (error) {
            console.error(error);
            toast.error("Erro ao salvar aposta");
        }
    }

    const isEditing = !!defaultValues?.id;

    return (
        <Sheet open={isOpen} onOpenChange={(open) => {
            setIsOpen(open)
            if (!open) {
                form.reset()
            }
        }}>
            <SheetContent className="overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>
                        {isEditing ? "Editar aposta" : "Adicionar aposta"}
                    </SheetTitle>
                    <SheetDescription>
                        {isEditing
                            ? "Atualize as informações da aposta."
                            : "Preencha as informações abaixo para adicionar uma nova aposta à planilha."}
                    </SheetDescription>
                </SheetHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-6">
                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Data</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant="outline"
                                                    className={cn(
                                                        "w-full pl-3 text-left font-normal",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(field.value, "PPP", { locale: ptBR })
                                                    ) : (
                                                        <span>Selecione uma data</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date < new Date("1900-01-01")
                                                }
                                                initialFocus
                                                locale={ptBR}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="competition"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Competição</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Copa do Brasil" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="homeTeam"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Time da Casa</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Flamengo" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="awayTeam"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Time Visitante</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Palmeiras" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="athlete"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Atleta (Opcional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Cristiano Ronaldo" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="market"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mercado</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Mais de 2.5 gols" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="stake"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Stake (Unidades)</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                step="0.01"
                                                placeholder="1.00"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="odd"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Odd</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                step="0.01"
                                                placeholder="2.50"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="result"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Resultado</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione o resultado" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value={BetResult.GREEN}>Ganho (Green)</SelectItem>
                                            <SelectItem value={BetResult.RED}>Perdido (Red)</SelectItem>
                                            <SelectItem value={BetResult.VOID}>Reembolso (Void)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">
                                Lucro Calculado
                            </label>
                            <Input
                                type="text"
                                disabled
                                value={
                                    calculatedProfit === 0
                                        ? "0u"
                                        : calculatedProfit > 0
                                            ? `+${calculatedProfit.toFixed(2).replace('.', ',')}u`
                                            : `${calculatedProfit.toFixed(2).replace('.', ',')}u`
                                }
                                className={`text-center font-semibold ${calculatedProfit > 0
                                    ? "text-green-500"
                                    : calculatedProfit < 0
                                        ? "text-red-500"
                                        : "text-gray-400"
                                    }`}
                            />
                            <p className="text-xs text-muted-foreground">
                                Calculado automaticamente em unidades com base na odd e resultado
                            </p>
                        </div>

                        <SheetFooter className="gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                {isEditing ? "Salvar alterações" : "Adicionar"}
                            </Button>
                        </SheetFooter>
                    </form>
                </Form>
            </SheetContent>
        </Sheet>
    );
}

export default UpsertBetSheet;