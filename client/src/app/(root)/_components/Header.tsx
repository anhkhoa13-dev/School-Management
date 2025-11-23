import Image from 'next/image'
import Link from 'next/link'
import NavItems from './NavItems'
import UserDropdown from './UserDropdown'


export default function Header() {
    return (
        <header className="">
            <div className="container mx-auto flex items-center justify-between">
                <Link href="/">
                    <Image
                        src="/assets/logo.svg"
                        alt={"TradeX logo"}
                        width={120}
                        height={120}
                        loading="eager" />
                </Link>
                <div className="hidden sm:block">
                    <NavItems />
                </div>

                <UserDropdown />
            </div>
        </header>
    )
}
