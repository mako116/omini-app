import { TrendingUp, TrendingDown } from "lucide-react";
// import { Card } from "../";
import { Card } from "../ui/card";

interface StatCardProps {
  title: string;
  // value: string;
  value?: string | number;

  change?: number;
  changeLabel?: string;
  icon?: any;
  className?: string;
  classes?: string;
}

export function StatCard({ classes, title, value, icon, className }: StatCardProps) {

  return (
    <Card className={`${classes} p-6 `}>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <p
            style={{ fontFamily: 'SPMedium' }}
            className={`text-[13px] md:text-[16px] text-muted-foreground ${className} `}>{title}</p>
        </div>
        <p className="text-2xl font-bold ">{value}</p>
        {/* <div className="flex items-center gap-1 text-sm">
          {isPositive ? (
            <TrendingUp className="w-4 h-4 text-success" />
          ) : (
            <TrendingDown className="w-4 h-4 text-destructive" />
          )}
          <span className={cn(isPositive ? "text-success" : "text-destructive")}>
            {isPositive ? "+" : ""}{change}%
          </span>
          <span className="text-muted-foreground">{changeLabel}</span>
        </div> */}
      </div>
    </Card>
  );
}
