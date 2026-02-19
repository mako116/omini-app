import React from "react";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void; // Updated type
    isLoading?: boolean;
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    isLoading = false,
    className = "",
    type = "button",
    disabled = false,
}) => {
    return (
        <button
            onClick={onClick}
            disabled={isLoading || disabled}
            type={type}
            className={`
                w-full
                text-white
                py-[11px]
                rounded-[8px]
                transition-all
                duration-300
                hover:opacity-90
                disabled:opacity-50
                cursor-pointer
                ${className}
            `}
        >
            {isLoading ? "Loading..." : children}
        </button>
    );
};

export default Button;