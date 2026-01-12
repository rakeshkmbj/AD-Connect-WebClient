import React from "react";

interface SelectProps {
    options: { value: string | number; label: string }[]; // Array of options
    value: string | number; // Currently selected value
    onChange: (value: string | number) => void; // Handler for value change
    placeholder?: string; // Placeholder text
    className?: string; // Additional styling classes
}

const Select: React.FC<SelectProps> = ({ options, value, onChange, placeholder = "Select an option", className = "" }) => {
    return (
        <div className={`relative w-full ${className}`}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
                {/* Placeholder */}
                <option value="" disabled>
                    {placeholder}
                </option>
                {/* Options */}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;
