"use client";

import { Input } from "@/components/ui/input";
import { useState, useMemo, useRef } from "react";
import { useCryptoSymbolsQuery } from "@/hooks/useCryptoSymbol";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRouter } from "next/navigation";
import { CryptoSymbol } from "@/models/CryptoSymbol";

export default function SearchSymbol() {
    const router = useRouter();

    const { data: availableCrypto = [] } = useCryptoSymbolsQuery();

    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);

    const filtered = useMemo(() => {
        if (!query.trim()) return availableCrypto;

        const q = query.toUpperCase();
        return availableCrypto.filter(
            (item) =>
                item.symbol.toUpperCase().includes(q) ||
                item.instrument.toUpperCase().includes(q)
        );
    }, [query, availableCrypto]);

    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: filtered.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 42,
        overscan: 8,
    });

    const handleSelect = (crypto: CryptoSymbol) => {
        setQuery("");
        setOpen(false);

        router.push(`/trade/${crypto.symbol}`);
    };

    return (
        <div className="relative w-full">
            <Input
                placeholder="Search symbol..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setOpen(true)}
            />

            <div className="text-sm text-gray-500 mt-1">
                Loaded symbols: {availableCrypto.length}
            </div>

            {open && (
                <div
                    ref={parentRef}
                    className="absolute left-0 right-0 mt-2 max-h-64 overflow-x-auto rounded-md border bg-white"
                    style={{
                        height: "260px",
                        overflow: 'auto',
                    }}
                >
                    <div
                        style={{
                            height: `${rowVirtualizer.getTotalSize()}px`,
                            position: "relative",
                        }}
                    >
                        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                            const item = filtered[virtualRow.index];

                            return (
                                <div
                                    key={virtualRow.key}
                                    className="absolute left-0 right-0 px-3 py-2 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSelect(item)}
                                    style={{
                                        transform: `translateY(${virtualRow.start}px)`,
                                        height: virtualRow.size,
                                    }}
                                >
                                    <div className="font-medium">
                                        {item.instrument}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
