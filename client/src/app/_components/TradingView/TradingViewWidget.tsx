"use client"

import useTradingViewWidget from "@/hooks/useTradingViewWidget"
import { cn } from "@/lib/utils";
import { memo } from "react";

interface TradingViewWidgetProps {
    src: string;
    config: Record<string, unknown>;
    height?: number;
    className?: string;
}

const TradingViewWidget = ({ src, config, height = 600, className }: TradingViewWidgetProps) => {
    const containerRef = useTradingViewWidget(src, config, height);

    const isAutoSize = config.autoSize === true;

    return (
        <div
            className={cn("w-full overflow-hidden", isAutoSize ? "h-full" : "", className)}
            style={{ height: isAutoSize ? "100%" : height }}
        >
            <div
                className={cn('tradingview-widget-container', isAutoSize ? "h-full" : "")}
                ref={containerRef}
                style={{ height: "100%", width: "100%" }}
            >
                <div className="tradingview-widget-container__widget" style={{ height: "100%", width: "100%" }} />
            </div>
        </div>
    )
}

export default memo(TradingViewWidget)