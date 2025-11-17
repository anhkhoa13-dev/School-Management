import React from 'react'
import Header from './_components/Header';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main className="">
            <Header />
            <div className="container mx-auto">
                {children}
            </div>
        </main>
    )
}