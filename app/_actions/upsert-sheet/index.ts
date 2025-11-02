"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { SheetMonth, SheetSport } from "@prisma/client"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import z from "zod"

interface UpsertSheetParams {
    id?: string
    name: string
    sport: SheetSport
    month: SheetMonth
}

const upsertSheetSchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().trim().min(1),
    sport: z.enum(SheetSport),
    month: z.enum(SheetMonth)
})

export const upsertSheet = async (params: UpsertSheetParams) => {
    upsertSheetSchema.parse(params)
    
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        throw new Error("Acesso não autorizado.")
    }

    if (params.id) {
        const existingSheet = await db.sheet.findUnique({
            where: { id: params.id },
            select: { userId: true }
        })

        if (!existingSheet) {
            throw new Error("Planilha não encontrada.")
        }

        if (existingSheet.userId !== session.user.id) {
            throw new Error("Você não tem permissão para editar esta planilha.")
        }

        await db.sheet.update({
            where: { id: params.id },
            data: {
                name: params.name,
                sport: params.sport,
                month: params.month,
            }
        })
    } else {
        await db.sheet.create({
            data: {
                name: params.name,
                sport: params.sport,
                month: params.month,
                userId: session.user.id
            }
        })
    }
    
    revalidatePath('/sheets')
}