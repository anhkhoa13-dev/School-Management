"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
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
        //TODO: Add logic logout
        router.push("/sign-in")
    }

    const dummy_user = {
        name: "Anh Khoa",
        email: "nvakhoi2111@gmail.com"
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    className="flex items-center cursor-pointer hover:bg-transparent hover:text-inherit"
                >
                    <Avatar className="h-8 w-8">
                        {/* <AvatarImage /> */}
                        <AvatarFallback className="text-sm font-bold" >
                            {dummy_user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:flex flex-col items-start">
                        <span className="text-base font-medium text-gray-400">
                            {dummy_user.name}
                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>
                    <div className="flex relative items-center gap-3 py-2">
                        <Avatar className="h-8 w-8">
                            {/* <AvatarImage /> */}
                            <AvatarFallback className="text-sm font-bold" >
                                {dummy_user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="text-base font-medium text-gray-400">
                                {dummy_user.name}
                            </span>
                            <span className="text-sm text-gray-500">
                                {dummy_user.email}
                            </span>
                        </div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className="text-md font-medium cursor-pointer"
                    asChild
                >
                    <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                    className="text-md font-medium cursor-pointer"
                    asChild
                >
                    <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={handleSignOut}
                    className="text-md font-medium cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2 " />
                    <span>Logout</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu >
    )
}
