"use client"

import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/app/_components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/app/_components/ui/form";
import { Input } from "@/app/_components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { SheetMonth, SheetSport } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { upsertSheet } from "@/app/_actions/upsert-sheet";

interface UpsertSheetDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    defaultValues?: {
        id?: string;
        name: string;
        sport: SheetSport;
        month: SheetMonth;
    };
}

const formSchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().trim().min(1, {
        message: "O nome é obrigatório.",
    }),
    sport: z.enum(SheetSport, {
        error: "Selecione um esporte válido."
    }),
    month: z.enum(SheetMonth, {
        error: "Selecione um mês válido."
    })
})

type FormSchema = z.infer<typeof formSchema>

const UpsertSheetDialog = ({ isOpen, setIsOpen, defaultValues }: UpsertSheetDialogProps) => {
    const form = useForm<FormSchema>({
        resolver: zodResolver(formSchema),
        defaultValues: defaultValues || {
            name: "",
            sport: undefined,
            month: undefined,
        },
    });

    useEffect(() => {
        if (defaultValues) {
            form.reset(defaultValues);
        }
    }, [defaultValues, form]);

    const onSubmit = async (data: FormSchema) => {
        try {
            await upsertSheet(data);

            toast.success(
                data.id
                    ? "Planilha atualizada com sucesso!"
                    : "Planilha criada com sucesso!"
            );

            setIsOpen(false);
            form.reset();
        } catch (error) {
            console.log(error);
            toast.error("Erro ao salvar planilha.");
        }
    };

    const isEditing = !!defaultValues?.id;

    return (
        <Dialog
            open={isOpen}
            onOpenChange={(open) => {
                setIsOpen(open);
                if (!open) {
                    form.reset();
                }
            }}
            modal={true}
        >
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? "Editar planilha" : "Criar planilha"}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? "Atualize as informações da planilha."
                            : "Preencha as informações para criar uma nova planilha."}
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Minhas apostas" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="sport"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Esporte</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione o esporte" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value={SheetSport.SOCCER}>Futebol</SelectItem>
                                            <SelectItem value={SheetSport.BASKETBALL}>Basquete</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="month"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mês</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione o mês" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value={SheetMonth.JANUARY}>Janeiro</SelectItem>
                                            <SelectItem value={SheetMonth.FEBRUARY}>Fevereiro</SelectItem>
                                            <SelectItem value={SheetMonth.MARCH}>Março</SelectItem>
                                            <SelectItem value={SheetMonth.APRIL}>Abril</SelectItem>
                                            <SelectItem value={SheetMonth.MAY}>Maio</SelectItem>
                                            <SelectItem value={SheetMonth.JUNE}>Junho</SelectItem>
                                            <SelectItem value={SheetMonth.JULY}>Julho</SelectItem>
                                            <SelectItem value={SheetMonth.AUGUST}>Agosto</SelectItem>
                                            <SelectItem value={SheetMonth.SEPTEMBER}>Setembro</SelectItem>
                                            <SelectItem value={SheetMonth.OCTOBER}>Outubro</SelectItem>
                                            <SelectItem value={SheetMonth.NOVEMBER}>Novembro</SelectItem>
                                            <SelectItem value={SheetMonth.DECEMBER}>Dezembro</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">
                                    Cancelar
                                </Button>
                            </DialogClose>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                {isEditing ? "Salvar alterações" : "Criar planilha"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

export default UpsertSheetDialog;