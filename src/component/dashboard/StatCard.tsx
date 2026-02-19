import { TrendingUp, TrendingDown } from "lucide-react";
// import { Card } from "../";
import { Card } from "../ui/card";

interface StatCardProps {
  title: string;
  value?: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: any;
  className?: string;
  classes?: string;
}

export function StatCard({ classes, title, value, change, isPositive, icon, className }: StatCardProps) {
  return (
    <Card className={`${classes} p-4 md:p-6 min-h-[140px] flex flex-col justify-between`}>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <p
            style={{ fontFamily: 'SPMedium' }}
            className={`text-[12px] md:text-[14px] font-medium ${className} `}>{title}</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-[20px] md:text-[28px] font-bold text-[#121212]">{value}</p>
          {change && (
            <div className={`flex items-center gap-1 text-[12px] md:text-[14px] font-medium`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-[#2ECC71]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#E74C3C]" />
              )}
              <span className={isPositive ? "text-[#2ECC71]" : "text-[#E74C3C]"}>
                {change}
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

