import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/_lib/auth";
import { db } from "@/app/_lib/prisma";
import DashboardClient from "./_components/dashboard-client";

const DashboardPage = async () => {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
        return redirect("/login");
    }

    const sheets = await db.sheet.findMany({
        where: {
            userId: session.user.id
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return <DashboardClient sheets={sheets} />;
}

export default DashboardPage;