"use client"

import useTradingViewWidget from "@/hooks/useTradingViewWidget"
import { memo } from "react";

interface TradingViewWidgetProps {
    src: string;
    config: Record<string, unknown>;
    height?: number;
    className?: string;
}

const TradingViewWidget = ({ src, config, height = 600, className }: TradingViewWidgetProps) => {
    const containerRef = useTradingViewWidget(src, config, height);

    return (
        <div className="tradingview-widget-container" ref={containerRef} style={{ height: height, width: "100%" }}>
            <div className="tradingview-widget-container__widget" style={{ height: height, width: "100%" }} />
        </div>
    )
}

export default memo(TradingViewWidget)



