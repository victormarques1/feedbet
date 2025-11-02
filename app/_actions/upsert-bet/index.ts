"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { BetResult } from "@prisma/client"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import z from "zod"

interface UpsertBetParams {
    id?: string
    sheetId: string
    date: Date
    competition: string
    homeTeam: string
    awayTeam: string
    athlete?: string
    market: string
    stake: number
    odd: number
    result: BetResult
    profit: number
}

const upsertBetSchema = z.object({
    id: z.string().uuid().optional(),
    sheetId: z.string().uuid(),
    date: z.date(),
    competition: z.string().trim().min(1, "A competição é obrigatória"),
    homeTeam: z.string().trim().min(1, "O time da casa é obrigatório"),
    awayTeam: z.string().trim().min(1, "O time visitante é obrigatório"),
    athlete: z.string().trim().optional(),
    market: z.string().trim().min(1, "O mercado é obrigatório"),
    stake: z.number().positive("Stake deve ser positivo"),
    odd: z.number().gt(1, "Odd deve ser maior que 1"),
    result: z.nativeEnum(BetResult),
    profit: z.number()
})

export const upsertBet = async (params: UpsertBetParams) => {
    upsertBetSchema.parse(params)
    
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

    if (params.id) {
        const existingBet = await db.bet.findUnique({
            where: { id: params.id },
            select: { sheetId: true }
        })

        if (!existingBet) {
            throw new Error("Aposta não encontrada.")
        }

        if (existingBet.sheetId !== params.sheetId) {
            throw new Error("Você não tem permissão para editar esta aposta.")
        }

        await db.bet.update({
            where: { id: params.id },
            data: {
                date: params.date,
                competition: params.competition,
                homeTeam: params.homeTeam,
                awayTeam: params.awayTeam,
                athlete: params.athlete || null,
                market: params.market,
                stake: params.stake,
                odd: params.odd,
                result: params.result,
                profit: params.profit
            }
        })
    } else {
        await db.bet.create({
            data: {
                sheetId: params.sheetId,
                date: params.date,
                competition: params.competition,
                homeTeam: params.homeTeam,
                awayTeam: params.awayTeam,
                athlete: params.athlete || null,
                market: params.market,
                stake: params.stake,
                odd: params.odd,
                result: params.result,
                profit: params.profit
            }
        })
    }
    
    revalidatePath(`/sheets/${params.sheetId}`)
    revalidatePath('/sheets')
}