import { CryptoSymbol } from "../../models/CryptoSymbol";

const BINANCE_SPOT = "https://api.binance.com/api/v3/exchangeInfo";


async function fetchBinanceSymbols(url: string): Promise<string[]> {
    const res = await fetch(url, { cache: "force-cache" });
    const data = await res.json();

    return data.symbols
        .filter((s: any) => s.status === "TRADING")
        .map((s: any) => s.symbol);
}

export async function fetchAllBinaceSymbols(): Promise<CryptoSymbol[]> {
    const [spot] = await Promise.all([
        fetchBinanceSymbols(BINANCE_SPOT),
    ]);

    const convert = (instrument: string): CryptoSymbol => ({
        exchange: "BINANCE",
        instrument,
        symbol: `BINANCE:${instrument}`,
    });

    return [
        ...spot.map(convert),
    ];
}