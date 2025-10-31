import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/app/_components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/app/_components/ui/form";
import { Input } from "@/app/_components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { SHEET_MONTH_OPTIONS, SHEET_SPORT_OPTIONS } from "@/app/_constants/sheet";
import z from "zod";
import { SheetMonth, SheetSport } from "@prisma/client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addSheet } from "@/app/_actions/add-sheet";
import { toast } from "sonner";
interface UpsertSheetDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    defaultValues?: FormSchema
}

type FormSchema = z.infer<typeof formSchema>

const formSchema = z.object({
    name: z.string().trim().min(1, {
        message: "O nome é obrigatório."
    }),
    sport: z.enum(SheetSport, {
        error: "Selecione um esporte válido."
    }),
    month: z.enum(SheetMonth, {
        error: "Selecione um mês válido."
    })
})

const UpsertSheetDialog = ({ isOpen, setIsOpen }: UpsertSheetDialogProps) => {
    const form = useForm<FormSchema>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
        },
    })

    const onSubmit = async (data: FormSchema) => {
        try {
            await addSheet(data)

            toast.success("Planilha criada com sucesso!")
            setIsOpen(false)
            form.reset()
        } catch (error) {
            console.log(error)
            toast.success("Erro ao criar planilha")
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            setIsOpen(open)
            if (!open) {
                form.reset()
            }
        }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Criar planilha</DialogTitle>
                    <DialogDescription>
                        Preencha as informações abaixo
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
                                        <Input placeholder="Ex: Planilha de Outubro - Futebol" {...field} />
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
                                    <FormControl>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Futebol" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {SHEET_SPORT_OPTIONS.map(option => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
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
                                    <FormControl>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Outubro" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {SHEET_MONTH_OPTIONS.map(option => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" className="mt-2">Cancelar</Button>
                            </DialogClose>
                            <Button type="submit" className="mt-2">Adicionar</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export default UpsertSheetDialog;