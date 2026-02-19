// component/DateRangePicker/DateRangePicker.tsx

import React, { useState, useEffect, useRef } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { format, addDays, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay } from 'date-fns';
import { Button } from '../ui/button';

interface DateRangePickerProps {
    onChange: (range: { startDate: Date | null; endDate: Date | null; label: string }) => void;
    initialRange?: { startDate: Date | null; endDate: Date | null };
    className?: string;
}

const presetRanges = [
    { label: 'Today', days: 0 },
    { label: 'Yesterday', days: -1 },
    { label: 'Last 7 Days', days: -7 },
    { label: 'Last 30 Days', days: -30 },
    { label: 'This Month', custom: 'month' },
    { label: 'Custom', custom: 'custom' },
];

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
    onChange,
    initialRange,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedRange, setSelectedRange] = useState<{
        startDate: Date | null;
        endDate: Date | null;
        label: string;
    }>({
        startDate: initialRange?.startDate || null,
        endDate: initialRange?.endDate || null,
        label: 'Select Date Range'
    });
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [tempStartDate, setTempStartDate] = useState<Date | null>(null);
    const [tempEndDate, setTempEndDate] = useState<Date | null>(null);
    const [hoverDate, setHoverDate] = useState<Date | null>(null);
    const [activePreset, setActivePreset] = useState<string>('');

    const pickerRef = useRef<HTMLDivElement>(null);

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle preset selection
    const handlePresetClick = (preset: typeof presetRanges[0]) => {
        const today = new Date();
        let startDate: Date | null = null;
        let endDate: Date | null = null;
        let label = preset.label;

        switch (preset.label) {
            case 'Today':
                startDate = today;
                endDate = today;
                setActivePreset('today');
                break;
            case 'Yesterday':
                startDate = subDays(today, 1);
                endDate = subDays(today, 1);
                setActivePreset('yesterday');
                break;
            case 'Last 7 Days':
                startDate = subDays(today, 6);
                endDate = today;
                setActivePreset('week');
                break;
            case 'Last 30 Days':
                startDate = subDays(today, 29);
                endDate = today;
                setActivePreset('month');
                break;
            case 'This Month':
                startDate = startOfMonth(today);
                endDate = endOfMonth(today);
                setActivePreset('thisMonth');
                break;
            case 'Custom':
                setActivePreset('custom');
                // Don't set dates for custom
                break;
        }

        if (startDate && endDate) {
            setSelectedRange({ startDate, endDate, label });
            onChange({ startDate, endDate, label });
            if (preset.label !== 'Custom') {
                setIsOpen(false);
            }
        }
    };

    // Generate calendar days
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        // Add the days of the month
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const handleDateClick = (date: Date) => {
        if (!tempStartDate || (tempStartDate && tempEndDate)) {
            setTempStartDate(date);
            setTempEndDate(null);
        } else if (tempStartDate && !tempEndDate) {
            if (date < tempStartDate) {
                setTempEndDate(tempStartDate);
                setTempStartDate(date);
            } else {
                setTempEndDate(date);
            }
        }
    };

    const handleApplyCustom = () => {
        if (tempStartDate && tempEndDate) {
            const label = `${format(tempStartDate, 'MMM d, yyyy')} - ${format(tempEndDate, 'MMM d, yyyy')}`;
            setSelectedRange({ startDate: tempStartDate, endDate: tempEndDate, label });
            onChange({ startDate: tempStartDate, endDate: tempEndDate, label });
            setIsOpen(false);
            setActivePreset('custom');
        }
    };

    const handleClear = () => {
        setSelectedRange({ startDate: null, endDate: null, label: 'Select Date Range' });
        setTempStartDate(null);
        setTempEndDate(null);
        setActivePreset('');
        onChange({ startDate: null, endDate: null, label: 'Select Date Range' });
        setIsOpen(false);
    };

    const isInRange = (date: Date) => {
        if (!tempStartDate) return false;
        if (tempEndDate) {
            return date >= tempStartDate && date <= tempEndDate;
        }
        if (hoverDate && !tempEndDate) {
            const start = tempStartDate < hoverDate ? tempStartDate : hoverDate;
            const end = tempStartDate < hoverDate ? hoverDate : tempStartDate;
            return date >= start && date <= end;
        }
        return isSameDay(date, tempStartDate);
    };

    const isSelected = (date: Date) => {
        return (tempStartDate && isSameDay(date, tempStartDate)) ||
            (tempEndDate && isSameDay(date, tempEndDate));
    };

    const formatDisplayDate = () => {
        if (selectedRange.startDate && selectedRange.endDate) {
            return `${format(selectedRange.startDate, 'MMM d, yyyy')} - ${format(selectedRange.endDate, 'MMM d, yyyy')}`;
        }
        return selectedRange.label;
    };

    return (
        <div className={`relative ${className}`} ref={pickerRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex h-[54px] items-center gap-3 px-4 border border-[#E3E3E3] rounded-[15px] bg-white hover:bg-gray-50 transition-colors min-w-[280px]"
            >
                <CalendarIcon className="w-5 h-5 text-[#008ACB]" />
                <div className="flex flex-col items-start leading-tight flex-1">
                    <span className="text-[#121212] opacity-50 text-[10px]">Date Range</span>
                    <span className="text-[#121212] text-[13px] font-medium">
                        {formatDisplayDate()}
                    </span>
                </div>
                {selectedRange.startDate && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClear();
                        }}
                        className="p-1 hover:bg-gray-100 rounded-full"
                    >
                        <X className="w-4 h-4 text-gray-400" />
                    </button>
                )}
            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <div className="absolute right-0 mt-2 z-50 bg-white rounded-[15px] shadow-xl border border-[#E3E3E3] w-[700px]">
                    <div className="flex">
                        {/* Preset Ranges */}
                        <div className="w-1/3 border-r border-[#E3E3E3] p-4">
                            <h3 className="text-sm font-semibold text-[#121212] mb-3">Preset Ranges</h3>
                            <div className="space-y-2">
                                {presetRanges.map((preset) => (
                                    <button
                                        key={preset.label}
                                        onClick={() => handlePresetClick(preset)}
                                        className={`w-full text-left px-3 py-2 rounded-[10px] text-sm transition-colors ${activePreset === preset.label.toLowerCase().replace(' ', '')
                                            ? 'bg-[#008ACB] text-white'
                                            : 'hover:bg-[#F0F4F8] text-[#121212]'
                                            }`}
                                    >
                                        {preset.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Calendar */}
                        <div className="w-2/3 p-4">
                            <div className="flex justify-between items-center mb-4">
                                <button
                                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
                                    className="p-1 hover:bg-[#F0F4F8] rounded-full"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <h3 className="text-sm font-semibold text-[#121212]">
                                    {format(currentMonth, 'MMMM yyyy')}
                                </h3>
                                <button
                                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
                                    className="p-1 hover:bg-[#F0F4F8] rounded-full"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Weekday headers */}
                            <div className="grid grid-cols-7 gap-1 mb-2">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                                    <div key={day} className="text-center text-xs font-medium text-[#666666]">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar days */}
                            <div className="grid grid-cols-7 gap-1">
                                {getDaysInMonth(currentMonth).map((date, index) => (
                                    <div key={index} className="aspect-square">
                                        {date ? (
                                            <button
                                                onClick={() => handleDateClick(date)}
                                                onMouseEnter={() => setHoverDate(date)}
                                                onMouseLeave={() => setHoverDate(null)}
                                                className={`w-full h-full flex items-center justify-center text-sm rounded-full transition-colors
                                                    ${isSelected(date)
                                                        ? 'bg-[#008ACB] text-white'
                                                        : isInRange(date)
                                                            ? 'bg-[#E8F4FF] text-[#008ACB]'
                                                            : 'hover:bg-[#F0F4F8] text-[#121212]'
                                                    }`}
                                            >
                                                {format(date, 'd')}
                                            </button>
                                        ) : (
                                            <div className="w-full h-full" />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Action buttons */}
                            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-[#E3E3E3]">
                                <Button
                                    variant="outline"
                                    onClick={handleClear}
                                    className="px-4 py-2 text-sm"
                                >
                                    Clear
                                </Button>
                                <Button
                                    onClick={handleApplyCustom}
                                    disabled={!tempStartDate || !tempEndDate}
                                    className="px-4 py-2 text-sm bg-[#008ACB] text-white hover:bg-[#0070a3] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Apply
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};