import React from "react";

export type TransactionStatus = "Sucessful" | "Pending" | "Cancelled";

export interface TransactionItem {
    name: string;
    type: string;
    amount: string;
    status: TransactionStatus;
    date: string;
    transactionId: string;
}

interface TableProps {
    data: TransactionItem[];
    bgColor?: string; // table background
}

const Table: React.FC<TableProps> = ({
    data,
    bgColor = "#FFFFFF",
}) => {
    const getStatusColor = (status: TransactionStatus) =>
    ({
        Sucessful: "text-[#2ECC71]",
        Pending: "text-[#F39C12]",
        Cancelled: "text-[#E74C3C]",
    }[status] || "text-gray-500");

    return (
        <div
            className="w-full rounded-[12px] p-4 overflow-x-auto"
            style={{ backgroundColor: bgColor }}
        >
            <table className="w-full border-collapse">
                {/* Table Head */}
                <thead>
                    <tr className="border-b border-[#121212]">
                        {[
                            "Name",
                            "Type",
                            "Amount",
                            "Status",
                            "Date",
                            "Transaction ID",
                        ].map((head) => (
                            <th
                                key={head}
                                className="text-left text-[13px] font-medium text-[#121212] py-3"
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
                            key={index}
                            className="border-b border-[#E3E3E3] last:border-b-0"
                        >
                            <td className="py-3 text-[13px] text-[#444444]">
                                {item.name}
                            </td>
                            <td className="py-3 text-[13px] text-[#444444]">
                                {item.type}
                            </td>
                            <td className="py-3 text-[13px] font-medium text-[#121212]">
                                {item.amount}
                            </td>
                            <td
                                className={`py-3 text-[13px] font-medium ${getStatusColor(
                                    item.status
                                )}`}
                            >
                                {item.status}
                            </td>
                            <td className="py-3 text-[13px] text-[#444444]">
                                {item.date}
                            </td>
                            <td className="py-3 text-[13px] text-[#6B7280]">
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
