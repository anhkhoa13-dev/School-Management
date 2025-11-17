import Image from 'next/image'
import Link from 'next/link'
import NavItems from './NavItems'
import UserDropdown from './UserDropdown'


export default function Header() {
    return (
        <header className="sticky top-0 ">
            <div className="container mx-auto flex items-center justify-between">
                <Link href="/">
                    <Image
                        src="/assets/logo.svg"
                        alt={"TradeX logo"}
                        width={140}
                        height={32}
                        className="h-20 w-auto cursor-pointer"
                        loading="eager" />

                </Link>
                <nav className="hidden sm:block">
                    <NavItems />
                </nav>

                <UserDropdown />

            </div>
        </header>
    )
}
