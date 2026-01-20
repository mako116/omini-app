


interface StatCardProps {
    title: string;
    // value: string;
    value2?: string | number;
    title2?: string;
    icon2?: any;
    desc2?: string;
    status2?: "Paid" | "Pending" | "Failed" | string; // typed for clarity
    icon?: any;
    className?: string;
    members?: boolean;
    clasessed?: string;
}
const CardBox = ({ clasessed, members, icon, title, value2, title2, icon2, desc2, status2 }: StatCardProps) => {

    const statusColor = {
        Paid: "text-[#2ECC71]",
        Pending: "text-[#F39C12]",
        Failed: "text-[#E74C3C]",
    }[status2 || ""] || "text-gray-500";

    return (
        <div className={`rounded-[10px] bg-[#F0F4F8] p-[15px] w-[350px] ${clasessed}`}>
            <div className="flex items-center gap-2 border-b py-[10px] border-[#E3E3E3]">
                <span>{icon}</span>
                <h3
                    style={{ fontFamily: 'SPMedium' }}
                    className="text-[#121212] text-[13px] md:text-[16px] leading-[24px]">{title}</h3>
            </div>
            <div className="flex justify-between items-center gap-2 mt-[10px]">
                <div className="flex items-center gap-2">
                    <img src={icon2} alt="" className="h-[28px] w-[28px]" />
                    <div className="flex  flex-col gap-2">
                        <h3 style={{ fontFamily: 'SPMedium' }}
                            className="text-[#121212] text-[12px] font-mediumg  leading-[20px]">{title2}</h3>
                        <div className="flex items-center gap-2 mt-[-7px]">
                            <p
                                style={{ fontFamily: 'poppinsNorm' }}
                                className=" text-[#A8A8A8] text-[9px] leading-[16px]">{desc2}</p>
                            <p
                                style={{ fontFamily: 'poppinsNorm' }}
                                className={`text-[9px] font-semibold ${statusColor}`}
                            >{status2}</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-1">
                    <p className=" text-[11px] text-[#008ACB]"> {value2}</p>
                    {members && (
                        <p className=" text-[11px] text-[#C4C4C4]">Members</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CardBox







interface ScrollCardCardProps {
    title: string;
    // value: string;
    value2?: string | number;
    title2?: string;
    icon2?: any;
    desc2?: string;
    status2?: "Paid" | "Pending" | "Failed" | string; // typed for clarity
    icon?: any;
    className?: string;
}
export const ScrollCard = ({
    icon,
    title,
    title2,
    icon2,
}: ScrollCardCardProps) => {


    return (
        <div className="mt-[10px] rounded-[10px] bg-[#F0F4F8] p-[10px] w-[350px]">
            {/* Header */}
            <div className="flex items-center gap-2 border-b py-[10px] border-[#E3E3E3]">
                <span>{icon}</span>
                <h3
                    style={{ fontFamily: "SPMedium" }}
                    className="text-[#121212] text-[13px] md:text-[16px] leading-[24px]"
                >
                    {title}
                </h3>
            </div>

            <div className="mt-[10px] overflow-x-auto scrollbar-hide no-scrollbar">
                <div className="flex items-center gap-4 flex-nowrap min-w-max">
                    <div className="flex items-center gap-2 border rounded-[5px] border-[#DFDFDF] p-2 ">
                        <img src={icon2} alt="" className="h-[28px] w-[28px]" />
                        <div className="flex flex-col gap-1">
                            <h3
                                style={{ fontFamily: "SPMedium" }}
                                className="text-[#121212] text-[11px] leading-[20px]"
                            >
                                {title2}
                            </h3>
                        </div>
                    </div>


                </div>

            </div>
        </div>
    );
};


