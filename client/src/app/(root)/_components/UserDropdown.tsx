"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ghost, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"


export default function UserDropDown() {
    const router = useRouter()

    const handleSignOut = async () => {
        router.push("/login")
    }

    const dummy_user = {
        name: "Anh Khoa",
        email: "nvakhoi2111@gmail.com"
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-3 relative rounded-full cursor-pointer">
                <Avatar className="h-8 w-8">
                    {/* <AvatarImage /> */}
                    <AvatarFallback className="text-sm font-semibold" >
                        {dummy_user.name[0]}
                    </AvatarFallback>
                </Avatar>

                <span className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground whitespace-nowrap">
                    {dummy_user.name}
                </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10}>
                <DropdownMenuLabel className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                        {/* <AvatarImage /> */}
                        <AvatarFallback >
                            {dummy_user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-base font-medium text-primary">
                            {dummy_user.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            {dummy_user.email}
                        </span>
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleSignOut} variant="destructive">
                    <LogOut />
                    <span>Logout</span>
                </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu >
    )
}
