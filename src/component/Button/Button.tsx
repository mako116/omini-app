import React from "react";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    isLoading?: boolean;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    isLoading = false,
    className = "",
}) => {
    return (
        <button
            onClick={onClick}
            disabled={isLoading}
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