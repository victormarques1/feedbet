"use server"

import { authOptions } from "@/app/_lib/auth"
import { db } from "@/app/_lib/prisma"
import { SheetMonth, SheetSport } from "@prisma/client"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import z from "zod"

interface AddSheetParams {
    name: string
    sport: SheetSport
    month: SheetMonth
}

const addSheetSchema = z.object({
    name: z.string().trim().min(1),
    sport: z.enum(SheetSport),
    month: z.enum(SheetMonth)
})

export const addSheet = async (params: AddSheetParams) => {
    addSheetSchema.parse(params)
    
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
        throw new Error("Acesso não autorizado.")
    }

    await db.sheet.create({
        data: {
            ...params,
            userId: session.user.id
        }
    })
    
    revalidatePath('/sheets')
}