import React from "react";
import type { UserStatus } from "../../features/Community/Community";

export type TransactionStatus = "Sucessful" | "Pending" | "Cancelled";

export interface TransactionItem {
    name: string;
    type: string;
    amount: string;
    status: TransactionStatus;
    userStatus?: UserStatus;

    date?: string;
    transactionId?: string;
}

interface TableProps {
    data: TransactionItem[];
    headers: string[];
    bgColor?: string;
    classNames?: string;
    className?: string;

}

const Table: React.FC<TableProps> = ({
    data,
    headers,
    bgColor = "#FFFFFF",
    classNames,
    className
}) => {
    const getStatusColor = (status: TransactionStatus) =>
    ({
        Sucessful: "text-[#2ECC71]",
        Pending: "text-[#F39C12]",
        Cancelled: "text-[#E74C3C]",
    }[status] || "text-gray-500");

    return (
        <div
            className="w-full rounded-[12px]  overflow-x-auto"
            style={{ backgroundColor: bgColor }}
        >
            <table className="w-full border-collapse ">
                {/* Table Head */}
                <thead>
                    <tr className={`${classNames}   border-[#121212]`}>
                        {headers.map((head) => (
                            <th
                                key={head}
                                className={`${className} text-left text-[13px] font-medium  py-3`}
                            >
                                {head}
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                    {data.map((item, index) => (
                        <tr
                            style={{ fontFamily: "poppinsNorm" }}

                            key={index}
                            className="border-b border-[#E3E3E3] last:border-b-0"
                        >
                            <td className="py-3 text-[13px] text-[#A8A8A8]">
                                {item.name}
                            </td>
                            <td className="py-3 text-[13px] text-[#A8A8A8]">
                                {item.type}
                            </td>
                            <td className="py-3 text-[13px] font-medium text-[#A8A8A8]">
                                {item.amount}
                            </td>
                            <td
                                className={`py-3 text-[13px] font-medium ${getStatusColor(
                                    item.status
                                )}`}
                            >
                                {item.status}
                            </td>
                            <td className="py-3 text-[13px] text-[#A8A8A8]">
                                {item.date}
                            </td>
                            <td className="py-3 text-[13px] text-[#A8A8A8]">
                                {item.transactionId}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
