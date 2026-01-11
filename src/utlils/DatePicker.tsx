import * as React from "react";
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  subDays,
} from "date-fns";
import { DateRange, DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { CalendarIcon } from "lucide-react";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

type Props = {
  value: DateRange;
  onChange: (range: DateRange) => void;
};

export function DateRangePicker({ value, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const apply = (r: DateRange) => {
    onChange(r);
    setOpen(false);
  };

  // Presets
  const presets = [
    {
      label: "Last 7 Days",
      run: () =>
        apply({
          from: subDays(new Date(), 7),
          to: new Date(),
        }),
    },
    {
      label: "Last 30 Days",
      run: () =>
        apply({
          from: subDays(new Date(), 30),
          to: new Date(),
        }),
    },
    {
      label: "This Week",
      run: () =>
        apply({
          from: startOfWeek(new Date(), { weekStartsOn: 1 }),
          to: endOfWeek(new Date(), { weekStartsOn: 1 }),
        }),
    },
    {
      label: "This Month",
      run: () =>
        apply({
          from: startOfMonth(new Date()),
          to: endOfMonth(new Date()),
        }),
    },
  ];

  const resetRange = () => {
    onChange({
      from: undefined,
      to: undefined,
    });
  };

  const handleSelect = (range: DateRange | undefined) => {
    if (!range) return;

    onChange(range);

    if (range.from && range.to) {
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2 shadow-sm bg-white"
        >
          <CalendarIcon className="w-4 h-4" />
          {value?.from ? (
            value.to ? (
              <>
                {format(value.from, "PP")} - {format(value.to, "PP")}
              </>
            ) : (
              format(value.from, "PP")
            )
          ) : (
            <span>Select date range</span>
          )}
        </Button>
      </PopoverTrigger>

      {/* <PopoverContent
        align="end"
        className="p-4 bg-white shadow-lg rounded-lg border w-auto sm:w-auto w-[90vw]"
      >
        <div
          className={`flex ${isMobile ? "flex-col gap-4" : "flex-row gap-4"}`}
        >
           <div
            className={`${isMobile ? "w-full border-b pb-3" : "w-40 border-r pr-4"
              } flex flex-col gap-2`}
          >
            <h4 className="text-sm font-semibold mb-2">Quick Filters</h4>

            {presets.map((p) => (
              <Button
                key={p.label}
                variant="ghost"
                className="justify-start px-2 text-left hover:bg-gray-100"
                onClick={p.run}
              >
                {p.label}
              </Button>
            ))}

    
          </div>

           <div className={`${isMobile ? "w-full" : ""}`}>
            <DayPicker
              mode="range"
              selected={value}
              onSelect={handleSelect}
              numberOfMonths={isMobile ? 1 : 2}
            />
          </div>
        </div>
      </PopoverContent> */}


      <PopoverContent
        align="end"
        className="p-4 bg-white shadow-lg rounded-lg border w-auto sm:w-auto w-[90vw] max-h-[80vh] overflow-y-auto"
      >
        <div className={`flex ${isMobile ? "flex-col gap-4" : "flex-row gap-4"}`}>
          {/* Presets */}
          <div
            className={`${isMobile ? "w-full border-b pb-3" : "w-40 border-r pr-4"
              } flex flex-col gap-2`}
          >
            <h4 className="text-sm font-semibold mb-2">Quick Filters</h4>

            {presets.map((p) => (
              <Button
                key={p.label}
                variant="ghost"
                className="justify-start px-2 text-left hover:bg-gray-100"
                onClick={p.run}
              >
                {p.label}
              </Button>
            ))}
          </div>

          {/* Calendar */}
          <div className={`${isMobile ? "w-full" : ""}`}>
            <DayPicker
              mode="range"
              selected={value}
              onSelect={handleSelect}
              numberOfMonths={isMobile ? 1 : 2}
            />
          </div>
        </div>
      </PopoverContent>

    </Popover>
  );
}
