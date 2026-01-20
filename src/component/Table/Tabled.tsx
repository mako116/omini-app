import React, { useState } from "react";
import { MoreHorizontal, MoreVertical } from "lucide-react";

export type Column<T> = {
    key: keyof T | string;
    header: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
};

interface RowAction<T> {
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

    return (
        <div
            className={`w-full rounded-[12px] overflow-x-auto ${classes}`}
            style={{ backgroundColor: bgColor }}
        >
            <table className="w-full border-collapse">
                <thead>
                    <tr className={headerClassName}>
                        {columns.map((col) => (
                            <th
                                key={String(col.key)}
                                className={`text-left text-[13px] font-medium py-3 ${col.className ?? ""}`}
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
                                    className="py-3 text-[13px] text-[#A8A8A8]"
                                >
                                    {col.render
                                        ? col.render(row)
                                        : (row as any)[col.key]}
                                </td>
                            ))}

                            {/* ACTIONS COLUMN */}
                            {rowActions && (
                                <td className="relative py-3">
                                    <button
                                        onClick={() =>
                                            setOpenIndex(
                                                openIndex === index ? null : index
                                            )
                                        }
                                        className="p-2 rounded-full hover:bg-[#F0F4F8]"
                                    >
                                        <MoreHorizontal color="#B3DDF3" className="w-[25px] h-[25px]" />
                                    </button>

                                    {openIndex === index && (
                                        <div className="absolute right-0 top-10 z-50 w-[236px] h-[258px] bg-white rounded-[10px] shadow-md border">
                                            {rowActions.map((action) => (
                                                <button
                                                    key={action.label}
                                                    onClick={() => {
                                                        action.onClick(row);
                                                        setOpenIndex(null);
                                                    }}
                                                    className="w-full h-[51px] mt-2 pb-6 border-b border-[#F0F4F8] flex gap-3 px-4 py-2 text-left text-[13px] md:text-[18px] text-[#000] hover:bg-[#F0F4F8]"
                                                >
                                                    <span>{action.icon}</span>   {action.label}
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
