import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputProps {
    label?: string;
    type?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;

    border?: string;
    className?: string;
    /** Icons */
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    name?: string;
    disabled?: any;
}

const Input: React.FC<InputProps> = ({
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    leftIcon,
    rightIcon,
    border,
    className,
    name,
    disabled
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div className="w-full">
            {label && (
                <label className="text-[#ABB8C4] text-sm block mb-2">
                    {label}
                </label>
            )}

            {/* Gradient border */}
            <div
                className={`p-[1.5px] rounded-[14px] transition-all duration-300 
                     `}
            >
                <div className="relative bg-[#fff] rounded-[12px]">
                    {/* Left Icon */}
                    {leftIcon && (
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            {leftIcon}
                        </span>
                    )}

                    <input
                        type={isPassword && showPassword ? "text" : type}
                        value={value}
                        disabled={disabled}
                        onChange={onChange}
                        placeholder={placeholder}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        name={name}
                        className={`
                            
                            w-full h-[62px]
                            rounded-[50px]
                            ${border}
                            bg-[#fff]
                           
                            border
                             border-[#2A2F35]
                            outline-none
                             ${className}
                            ${leftIcon ? "pl-12" : "pl-4"}
                            ${isPassword ? "pr-12" : "pr-4"}
                        `}
                    />

                    {/* Password Toggle Icon */}
                    {isPassword && (
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </span>
                    )}

                    {/* Optional Right Icon (non-password) */}
                    {!isPassword && rightIcon && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                            {rightIcon}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Input;
