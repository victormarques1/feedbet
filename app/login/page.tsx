import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";

const LoginPage = () => {
    return (
        <div className="grid h-full md:grid-cols-2">
            <div className="mx-auto flex h-full max-w-[600px] flex-col justify-center p-8">
                <Image src="/feedbet-logo.svg" width={173} height={39} alt="Feedbet" className="mb-8" />
                <h1 className="mb-3 text-3xl font-bold md:text-4xl">Bem-vindo</h1>
                <p className="text-muted-foreground mb-8">
                    A Feedbet é uma plataforma de gestão de apostas esportivas que
                    utiliza IA para monitorar seus resultados, facilitando o controle de seus investimentos.
                </p>
                <Button variant="outline">
                    <LogInIcon className="mr-2" />
                    Fazer login ou criar conta
                </Button>
            </div>

            <div className="relative hidden h-full w-full md:block">
                <Image src="/login-bg-example.svg" alt="Login" fill className="object-cover" />
            </div>

        </div>
    )
}

export default LoginPage;