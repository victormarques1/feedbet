"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import z from "zod"

const deleteBetSchema = z.object({
    betId: z.string().uuid("ID inválido"),
    sheetId: z.string().uuid("ID da planilha inválido")
})

interface DeleteBetParams {
    betId: string
    sheetId: string
}

export const deleteBet = async (params: DeleteBetParams) => {
    deleteBetSchema.parse(params)
    
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        throw new Error("Acesso não autorizado.")
    }

    const sheet = await db.sheet.findUnique({
        where: { id: params.sheetId },
        select: { userId: true }
    })

    if (!sheet || sheet.userId !== session.user.id) {
        throw new Error("Planilha não encontrada ou acesso negado.")
    }

    const bet = await db.bet.findUnique({
        where: { id: params.betId },
        select: { sheetId: true }
    })

    if (!bet) {
        throw new Error("Aposta não encontrada.")
    }

    if (bet.sheetId !== params.sheetId) {
        throw new Error("Você não tem permissão para excluir esta aposta.")
    }
    
    await db.bet.delete({
        where: { id: params.betId }
    })
    
    revalidatePath(`/sheets/${params.sheetId}`)
    revalidatePath('/sheets')
}