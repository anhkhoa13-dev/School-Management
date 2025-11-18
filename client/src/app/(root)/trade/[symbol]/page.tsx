import { searchCoins } from "@/lib/actions/gecko.actions";
import SearchCommand from "../_components/SearchCommand";

interface TradePageProps {
    params: Promise<{ symbol: string }>
}

export default async function TradePage({ params }: TradePageProps) {
    const { symbol } = await params;
    const initialCoins = await searchCoins();
    return (
        <div>
            <div>{symbol}</div>

            <SearchCommand initial={initialCoins} />

        </div>

    )
}
