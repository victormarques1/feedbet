import { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/app/_lib/prisma";

export const authOptions: AuthOptions = {
    adapter: PrismaAdapter(db),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
    ],
    callbacks: {
        session: ({ session, user }) => ({ ...session, user: { ...session.user, id: user.id } })
    },
    secret: process.env.NEXTAUTH_SECRET,
}