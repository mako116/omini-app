// component/FilterBar/FilterBar.tsx

import React from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { DateRangePicker } from '../DateRangePicker/DateRangePicker';

interface FilterBarProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    dateRange: { startDate: Date | null; endDate: Date | null; label: string };
    onDateRangeChange: (range: { startDate: Date | null; endDate: Date | null; label: string }) => void;
    onClearFilters: () => void;
    hasActiveFilters: boolean;
    totalCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
    searchTerm,
    onSearchChange,
    dateRange,
    onDateRangeChange,
    onClearFilters,
    hasActiveFilters,
    totalCount
}) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[#121212]">All Businesses</h2>
                <span className="text-sm text-[#666666]">({totalCount} total)</span>
            </div>

            <div className="flex flex-wrap gap-3 w-full md:w-auto">
                {/* Search Input */}
                <div className="relative flex-1 md:flex-initial min-w-[250px]">
                    <input
                        type="text"
                        placeholder="Search by name, email, or store code..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="h-[54px] w-full pl-10 pr-4 rounded-[15px] border border-[#E3E3E3] bg-white focus:outline-none focus:ring-2 focus:ring-[#008ACB] focus:border-transparent"
                    />
                    <svg
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>

                {/* Date Range Picker */}
                <DateRangePicker
                    onChange={onDateRangeChange}
                    initialRange={dateRange}
                />

                {/* Clear Filters Button - Only show when filters are active */}
                {hasActiveFilters && (
                    <Button
                        variant="outline"
                        onClick={onClearFilters}
                        className="h-[54px] px-6 border-[#E3E3E3] hover:bg-red-50 hover:border-red-200 transition-colors group"
                    >
                        <X className="w-5 h-5 mr-2 text-gray-500 group-hover:text-red-500" />
                        <span className="text-gray-700 group-hover:text-red-600">Clear Filters</span>
                    </Button>
                )}
            </div>
        </div>
    );
};