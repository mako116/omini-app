import React from "react";

export type FilterStatus = "All" | "Active" | "Inactive" | "Suspended";

interface FilterTabsProps {
    value: FilterStatus;
    onChange: (val: FilterStatus) => void;
}

const tabs: FilterStatus[] = ["All", "Active", "Inactive", "Suspended"];

const FilterTabs: React.FC<FilterTabsProps> = ({ value, onChange }) => {
    return (
        <div className="flex bg-[#F0F4F8] rounded-[14px] p-1 ">
            {tabs.map((tab) => {
                const isActive = value === tab;

                return (
                    <button
                        key={tab}
                        onClick={() => onChange(tab)}
                        className={`cursor-pointer  h-[41px] px-[35px] tracking-[-2%] py-2 text-[14px] rounded-[12px] transition-all
                            ${isActive
                                ? "bg-[#FFFFFF] text-[#008ACB]"
                                : " text-[#008ACB]"
                            }`}
                        style={{ fontFamily: "SPMedium" }}
                    >
                        {tab}
                    </button>
                );
            })}
        </div>
    );
};

export default FilterTabs;
