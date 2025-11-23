import React from 'react'
import Image from 'next/image'
import Link from 'next/link';
import AbstractCard from './_components/AbstractCard';

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main className="min-h-screen">
            <section className="lg:grid lg:min-h-screen lg:grid-cols-13 bg-amber-50">
                {/* LEFT SIDE - VISUAL & BRANDING */}
                <div className="hidden lg:flex lg:col-span-7 flex-col justify-between overflow-hidden">
                    {/* Logo */}
                    <Link href="/" className="relative w-fit ">
                        <Image
                            src="/assets/logo.svg"
                            alt={"TradeX logo"}
                            width={120}
                            height={120}
                            loading="eager" />
                        <span className="absolute top-1/2 -translate-y-1/2 left-23 text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-white to-slate-400 ">
                            TradeX
                        </span>
                    </Link>


                    <div className="mx-auto">
                        <div className="w-130">
                            <AbstractCard />
                        </div>


                        <div className="mt-8 text-center max-w-md mx-auto">
                            <blockquote className="space-y-2">
                                <p className="text-lg font-medium text-primary">
                                    "The best platform to kickstart your investment journey — secure, fast, and completely transparent."
                                </p>
                                <div className="text-sm text-muted-foreground">— Alex Trader, Top Investor</div>
                            </blockquote>
                        </div>
                    </div>

                    <div className='py-7 px-5 text-xs text-muted-foreground'>
                        © 2024 TradeX Inc. All rights reserved.
                    </div>
                </div>

                {/* RIGHT SIDE - FORMS */}
                <section className="lg:col-span-6 flex items-center justify-center">
                    {children}
                </section>
            </section>
        </main>
    )
}
