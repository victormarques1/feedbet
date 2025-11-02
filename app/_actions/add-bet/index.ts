"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { BetResult } from "@prisma/client"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import z from "zod"

interface AddBetParams {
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

const addBetSchema = z.object({
    sheetId: z.string().uuid(),
    date: z.date(),
    competition: z.string().trim().min(1),
    homeTeam: z.string().trim().min(1),
    awayTeam: z.string().trim().min(1),
    athlete: z.string().trim().optional(),
    market: z.string().trim().min(1),
    stake: z.number().positive(),
    odd: z.number().gt(1),
    result: z.enum(BetResult),
    profit: z.number()
})

export const addBet = async (params: AddBetParams) => {
    addBetSchema.parse(params)
    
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
    
    revalidatePath(`/sheets/${params.sheetId}`)
    revalidatePath('/sheets')
}