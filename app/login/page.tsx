'use client'

import Image from "next/image"
import { Button } from "../_components/ui/button"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

const LoginPage = () => {
    const { data: session } = useSession()
    const router = useRouter()
    console.log(session)

    if (session) {
        router.push("/dashboard")
        return (
            <div className="flex h-screen items-center justify-center text-muted-foreground">
                Redirecionando...
            </div>
        );
    }

    return (
        <div className="grid h-full md:grid-cols-2">
            <div className="mx-auto flex h-full max-w-[600px] flex-col justify-center p-8">
                <Image src="/feedbet-logo.svg" width={173} height={39} alt="Feedbet" className="mb-8" />
                <h1 className="mb-3 text-3xl font-bold md:text-4xl">Bem-vindo</h1>
                <p className="text-muted-foreground mb-8">
                    A Feedbet é uma plataforma de gestão de apostas esportivas que
                    utiliza IA para monitorar seus resultados, facilitando o controle de seus investimentos.
                </p>
                <Button variant="outline" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
                    <Image src="/google-icon.svg" alt="Google icon" width={20} height={20} />
                    Entrar com Google
                </Button>
            </div>

            <div className="relative hidden h-full w-full md:block">
                <Image src="/login-bg-example.svg" alt="Login" fill className="object-cover" />
            </div>

        </div>
    )
}

export default LoginPage