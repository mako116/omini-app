
import { Card } from "@/components/ui/card";
import { useAnalyticsStore } from "@/store/AnalysticsStore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PackageSearch } from "lucide-react";
import { DateRange } from "react-day-picker";

export function OrderChart({ range }: { range: DateRange }) {
  const { orderHistory } = useAnalyticsStore();

  const chartData = orderHistory.map((d) => ({
    day: d.name.substring(0, 3),
    income: d.orderCount,
  }));

  const isEmpty = chartData.length === 0;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Order History</h2>
      </div>

      {isEmpty ? (
        <div className="h-[280px] flex flex-col items-center justify-center text-center text-muted-foreground">
          <PackageSearch className="w-12 h-12 mb-3 opacity-70" />
          <p className="text-sm">No order history for this date range</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <Tooltip />
            <Bar
              dataKey="income"
              fill="hsl(var(--primary))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
