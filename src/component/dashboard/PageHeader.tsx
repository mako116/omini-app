import React from "react";

interface PageHeaderProps {
    title: string;
    children?: React.ReactNode;
    classH3?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, children, classH3 }) => {
    return (
        <div className="flex justify-between items-center gap-2">
            <h3
                style={{ fontFamily: "SPMedium" }}
                className={` text-[15px] font-medium ${classH3}`}            >
                {title}
            </h3>

            <div className="flex gap-2 items-center">
                {children}
            </div>
        </div>
    );
};

export default PageHeader;
