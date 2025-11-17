"use client";

import { fetchAllBinaceSymbols } from "@/api/Crypto/binance";
import { useQuery } from "@tanstack/react-query";

export function useCryptoSymbolsQuery() {
    return useQuery({
        queryKey: ["crypto-symbols"],
        queryFn: fetchAllBinaceSymbols,
        staleTime: 1000 * 60 * 60,
    });
}
