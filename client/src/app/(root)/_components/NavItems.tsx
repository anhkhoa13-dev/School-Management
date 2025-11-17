"use client"

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { NAV_ITEMS } from '@/lib/constants';
import Link from 'next/link'

export default function NavItems() {
    const isMobile = useIsMobile();
    return (
        <NavigationMenu viewport={isMobile}>
            <NavigationMenuList className="flex-wrap">
                {
                    NAV_ITEMS.map((items, index) => (
                        <NavigationMenuItem key={index}>
                            <NavigationMenuLink asChild >
                                <Link href={items.href}>{items.title}</Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))
                }
            </NavigationMenuList>
        </NavigationMenu>

    )
}
