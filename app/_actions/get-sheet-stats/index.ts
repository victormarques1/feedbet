"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { BetResult } from "@prisma/client"
import { getServerSession } from "next-auth"

export interface SheetStats {
    totalProfit: number
    totalInvested: number
    mostProfitableMarket: {
        market: string
        profit: number
    } | null
    leastProfitableMarket: {
        market: string
        profit: number
    } | null
    winRate: number
    lossRate: number
    refundRate: number
    totalBets: number
    competitionStats: Array<{
        competition: string
        count: number
        profit: number
        percentage: number
    }>
    marketStats: Array<{
        market: string
        count: number
        profit: number
    }>
}

export const getSheetStats = async (sheetId: string): Promise<SheetStats> => {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        throw new Error("Acesso não autorizado.")
    }

    const sheet = await db.sheet.findUnique({
        where: { id: sheetId },
        include: {
            bets: true
        }
    })

    if (!sheet || sheet.userId !== session.user.id) {
        throw new Error("Planilha não encontrada ou acesso negado.")
    }

    const bets = sheet.bets

    const totalProfit = bets.reduce((sum, bet) => sum + Number(bet.profit), 0)
    const totalInvested = bets.reduce((sum, bet) => sum + Number(bet.stake), 0)

    const totalBets = bets.length
    const wonBets = bets.filter(bet => bet.result === BetResult.GREEN).length
    const lostBets = bets.filter(bet => bet.result === BetResult.RED).length
    const refundedBets = bets.filter(bet => bet.result === BetResult.VOID).length

    const winRate = totalBets > 0 ? (wonBets / totalBets) * 100 : 0
    const lossRate = totalBets > 0 ? (lostBets / totalBets) * 100 : 0
    const refundRate = totalBets > 0 ? (refundedBets / totalBets) * 100 : 0

    const marketMap = new Map<string, { count: number; profit: number }>()
    bets.forEach(bet => {
        const current = marketMap.get(bet.market) || { count: 0, profit: 0 }
        marketMap.set(bet.market, {
            count: current.count + 1,
            profit: current.profit + Number(bet.profit)
        })
    })

    const marketStats = Array.from(marketMap.entries())
        .map(([market, stats]) => ({
            market,
            count: stats.count,
            profit: stats.profit
        }))
        .sort((a, b) => b.profit - a.profit)

    const mostProfitableMarket = marketStats.length > 0 
        ? { market: marketStats[0].market, profit: marketStats[0].profit }
        : null

    const leastProfitableMarket = marketStats.length > 0
        ? { market: marketStats[marketStats.length - 1].market, profit: marketStats[marketStats.length - 1].profit }
        : null

    const competitionMap = new Map<string, { count: number; profit: number }>()
    bets.forEach(bet => {
        const current = competitionMap.get(bet.competition) || { count: 0, profit: 0 }
        competitionMap.set(bet.competition, {
            count: current.count + 1,
            profit: current.profit + Number(bet.profit)
        })
    })

    const competitionStats = Array.from(competitionMap.entries())
        .map(([competition, stats]) => ({
            competition,
            count: stats.count,
            profit: stats.profit,
            percentage: totalBets > 0 ? (stats.count / totalBets) * 100 : 0
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5) 

    return {
        totalProfit,
        totalInvested,
        mostProfitableMarket,
        leastProfitableMarket,
        winRate,
        lossRate,
        refundRate,
        totalBets,
        competitionStats,
        marketStats: marketStats.slice(0, 10) 
    }
}