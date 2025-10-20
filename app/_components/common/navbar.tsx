'use client'

import Image from "next/image"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from "../ui/navigation-menu"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Button } from "../ui/button"
import { usePathname } from "next/navigation"
import { signOut, useSession } from 'next-auth/react'
import Link from "next/link"
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet"
import { Menu } from "lucide-react"

const Navbar = () => {
    const pathname = usePathname()
    const { data: session } = useSession()

    const links = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Planilhas', href: '/planilhas' },
        { label: 'Assinatura', href: '/assinatura' },
    ]

    return (
        <nav className="flex items-center justify-between border-b border-neutral-800 md:px-6 px-3 py-3">
            <div className="flex gap-4">
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button size="icon" variant="ghost">
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[260px] bg-background">
                            <div className="flex flex-col gap-4 mt-8">
                                {links.map(link => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`text-base font-medium ${pathname === link.href
                                            ? 'text-primary'
                                            : 'text-muted-foreground hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                <Image src="/feedbet-logo.svg" alt="Feedbet Logo" width={160} height={39} />

                <div className="hidden md:flex">
                    <NavigationMenu>
                        <NavigationMenuList>
                            {links.map(link => (
                                <NavigationMenuItem key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`px-5 text-sm ${pathname === link.href ? 'text-primary' : 'text-muted-foreground hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
            </div>

            <div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="flex gap-3">
                            <Avatar className="w-[24px] h-[24px]">
                                <AvatarImage src={session?.user?.image ?? ''} />
                                <AvatarFallback>{session?.user?.name?.[0] ?? 'U'}</AvatarFallback>
                            </Avatar>
                            <span className="hidden text-sm font-medium md:inline">Victor Marques</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/login' })}>
                            Sair
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </nav>
    );
}

export default Navbar;