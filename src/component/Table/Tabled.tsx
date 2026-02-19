import React, { useState, useRef, useEffect } from "react";
import { MoreHorizontal, MoreVertical } from "lucide-react";

export type Column<T> = {
    key: keyof T | string;
    header: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
};

export interface RowAction<T> {
    label: string;
    onClick: (row: T) => void;
    icon?: React.ReactNode;
}

interface TabledProps<T> {
    data: T[];
    columns: Column<T>[];
    rowActions?: RowAction<T>[];
    bgColor?: string;
    headerClassName?: string;
    rowClassName?: string;
    classes?: string;
}

function Tabled<T>({
    data,
    columns,
    rowActions,
    bgColor = "#FFFFFF",
    headerClassName,
    rowClassName,
    classes
}: TabledProps<T>) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    // Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setOpenIndex(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Close dropdown when Escape key is pressed
    useEffect(() => {
        const handleEscKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpenIndex(null);
            }
        };

        document.addEventListener("keydown", handleEscKey);
        return () => {
            document.removeEventListener("keydown", handleEscKey);
        };
    }, []);

    return (
        <div
            className={`w-full rounded-[12px] overflow-x-auto scroll-container ${classes}`}
            style={{ backgroundColor: bgColor }}
        >
            <table className="w-full border-collapse">
                <thead>
                    <tr className={headerClassName}>
                        {columns.map((col) => (
                            <th
                                key={String(col.key)}
                                className={`text-left p-2 text-[13px] font-medium py-3 ${col.className ?? ""}`}
                            >
                                {col.header}
                            </th>
                        ))}
                        {rowActions && <th className="w-[40px]" />}
                    </tr>
                </thead>

                <tbody>
                    {data.map((row, index) => (
                        <tr
                            key={index}
                            className={`border-b border-[#E3E3E3] last:border-b-0 ${rowClassName ?? ""}`}
                        >
                            {columns.map((col) => (
                                <td
                                    key={String(col.key)}
                                    className="p-3 text-[13px] text-[#A8A8A8]"
                                >
                                    {col.render
                                        ? col.render(row)
                                        : (row as any)[col.key]}
                                </td>
                            ))}

                            {/* ACTIONS COLUMN */}
                            {rowActions && (
                                <td className="relative py-3 ">
                                    <button
                                        ref={buttonRef}
                                        onClick={() =>
                                            setOpenIndex(
                                                openIndex === index ? null : index
                                            )
                                        }
                                        className="p-2 cursor-pointer rounded-full hover:bg-[#F0F4F8] focus:outline-none focus:ring-2 focus:ring-[#008ACB] focus:ring-opacity-50"
                                    >
                                        <MoreHorizontal color="#B3DDF3" className="w-[25px] h-[25px]" />
                                    </button>

                                    {openIndex === index && (
                                        <div
                                            ref={dropdownRef}
                                            className="z-[100] absolute right-0 cursor-pointer top-10  w-[236px] h-auto bg-white rounded-[10px] shadow-md border animate-in fade-in-50 duration-200"
                                        >
                                            {rowActions.map((action) => (
                                                <button
                                                    key={action.label}
                                                    onClick={() => {
                                                        action.onClick(row);
                                                        setOpenIndex(null);
                                                    }}
                                                    className="w-full h-[51px] first:mt-2 border-b border-[#F0F4F8] last:border-b-0 flex gap-3 px-4 py-2 text-left text-[13px] md:text-[14px] text-[#000] hover:bg-[#F0F4F8] transition-colors duration-150"
                                                >
                                                    <span className="flex items-center">{action.icon}</span>
                                                    <span className="flex items-center">{action.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Tabled;