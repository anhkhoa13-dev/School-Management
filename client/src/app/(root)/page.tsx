import TradingViewWidget from "../_components/TradingView/TradingViewWidget";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col gap-4 md:gap-10 items-center sm:items-start">
            {/* <TradingViewWidget
                src={"https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"}
                config={{
                    allow_symbol_change: true,
                    calendar: false,
                    details: false,
                    hide_side_toolbar: true,
                    hide_top_toolbar: false,
                    hide_legend: false,
                    hide_volume: false,
                    hotlist: false,
                    interval: "D",
                    locale: "en",
                    save_image: true,
                    style: "1",
                    symbol: "NASDAQ:AAPL",
                    theme: "light",
                    timezone: "Etc/UTC",
                    watchlist: [],
                    withdateranges: false,
                    compareSymbols: [],
                    studies: [],
                    autosize: true,
                }}
            /> */}
        </div>

    )
}
