import { searchCoins } from "@/lib/actions/gecko.actions";
import SearchCommand from "../_components/SearchCommand";
import SymbolDetailWidget from "../_components/SymbolDetailWidget";
import AdvanceChartWidget from "../_components/AdvanceChartWidget";
import SpotOrderForm from "../_components/SpotOrderForm";

interface TradePageProps {
    params: Promise<{ symbol: string }>
}

export default async function TradePage({ params }: TradePageProps) {
    const { symbol } = await params;
    const initialCoins = await searchCoins();

    return (
        <div className="flex flex-col bg-background text-foreground gap-2">

            {/* TITLE */}
            <div className="flex justify-between relative">
                <SymbolDetailWidget
                    symbol={symbol}
                    className="border-2 rounded-sm"
                />
                <div className="hidden md:block absolute right-3 top-27">
                    <SearchCommand initial={initialCoins} />
                </div>
            </div>


            {/*  MAIN LAYOUT */}
            <div className="flex flex-col lg:grid lg:grid-cols-13 lg:grid-rows-1 xl:flex xl:flex-col gap-2">

                {/* CHART SECTION */}
                <section className="lg:col-span-9 border rounded-sm flex flex-col overflow-hidden h-auto xl:h-[500px]">

                    {/* CHART WRAPPER */}
                    <div className="w-full h-[400px] xl:h-full">
                        <AdvanceChartWidget symbol={symbol} />
                    </div>

                    {/* HISTORY (LG only) */}
                    <div className="hidden lg:block xl:hidden p-4 shrink-0 border-t bg-background">
                        <div className="text-xs font-bold text-muted-foreground mb-2">Recent Trades / History</div>
                        <div className="text-sm text-muted-foreground">
                            No recent trades.
                            <br />
                            (Table placeholder)
                        </div>
                    </div>

                </section>

                {/* TRADING TOOLS SECTION */}
                <section className="flex-1 lg:col-span-4 lg:flex lg:flex-col xl:flex-row">

                    <div className="flex flex-col w-full h-full xl:flex-row border-2 rounded-sm p-2 gap-2">
                        {/* Order Form */}
                        <div className="shrink-0 lg:flex-none xl:w-[700px] xl:h-full">
                            <SpotOrderForm symbol={symbol} currency={""} price={0} />
                        </div>


                        {/* History (xl only) */}
                        <div className="hidden xl:block flex-1 p-4 border-l-2">
                            <div className="text-xs font-bold text-muted-foreground mb-2">Recent Trades / History</div>
                            <div className="text-sm text-muted-foreground">No recent trades.</div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}