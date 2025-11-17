import SearchSymbol from "../_components/SearchSymbol";

interface TradePageProps {
    params: Promise<{ symbol: string }>
}

export default async function TradePage({ params }: TradePageProps) {
    const { symbol } = await params;

    return (
        <div>
            <div>{symbol}</div>

            <SearchSymbol />

        </div>

    )
}
