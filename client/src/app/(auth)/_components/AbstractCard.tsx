import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Bitcoin, TrendingUp } from "lucide-react";

export default function AbstractCard() {
    return (
        <Card className="@container/card transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="p-2 bg-yellow-500/70 rounded-lg">
                            <Bitcoin className="h-6 w-6" />
                        </div>

                        <div>
                            <h3 className="font-bold">BITCOIN</h3>
                            <span className="text-xs font-medium">BTC/USDT</span>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="font-mono font-bold text-lg">$64,230.50</p>
                        <p className="text-xs font-medium text-emerald-400 flex items-center justify-end">
                            <TrendingUp className="h-3 w-3 mr-1" /> +2.4%
                        </p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-30 w-full flex items-end space-x-1 justify-between mt-4 opacity-80">
                    {[40, 60, 45, 70, 50, 80, 65, 85, 75, 90, 60, 95].map((h, i) => (
                        <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`w-full rounded-t-sm transition-all duration-700 hover:bg-chart-1/90 ${i > 8 ? 'bg-chart-1' : 'bg-chart-5'}`}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
