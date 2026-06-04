import React from "react";

// 1. Declare the shape of your options state
interface Options {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

// 2. Define the exact types for the incoming component props
interface CheckboxGroupProps {
  options: Options;
  setOptions: React.Dispatch<React.SetStateAction<Options>>;
}

// 3. Define the strict layout for the loop array items
interface CheckboxConfigItem {
  id: keyof Options; // Forces ID to exactly be 'uppercase' | 'lowercase' | etc.
  label: string;
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ options, setOptions }) => {
  
  // 4. Type the incoming key parameter so TypeScript knows it's a valid property
  const handleCheckboxChange = (key: keyof Options) => {
    setOptions((prev: Options) => ({
      ...prev,
      [key]: !prev[key], 
    }));
  };

  // 5. Enforce our config array mapping types
  const checkboxConfig: CheckboxConfigItem[] = [
    { id: "uppercase", label: "Include Uppercase Letters" },
    { id: "lowercase", label: "Include Lowercase Letters" },
    { id: "numbers", label: "Include Numbers" },
    { id: "symbols", label: "Include Symbols" },
  ];

  return (
    <div className="mt-8 flex flex-col gap-4">
      {checkboxConfig.map((checkbox) => {
        const isChecked = options[checkbox.id];

        return (
          <label
            key={checkbox.id}
            className="flex items-center gap-4 cursor-pointer select-none group"
          >
            {/* Hidden native input */}
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => handleCheckboxChange(checkbox.id)}
              className="sr-only peer"
            />

            {/* Custom Checkbox Design Box */}
            <div
              className="w-5 h-5 border-2 border-[#e6e5ea] flex items-center justify-center transition-all duration-150 
              peer-checked:bg-[#a4ffaf] peer-checked:border-[#a4ffaf] group-hover:border-[#a4ffaf]"
            >
              {/* Checkmark Icon */}
              <svg
                className={`w-3 h-3 text-[#18171f] stroke-[4] transition-all duration-150 ${
                  isChecked ? "opacity-100 scale-100" : "opacity-0 scale-50"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>

            {/* Label Text */}
            <span className="text-[#e6e5ea] font-mono text-sm">
              {checkbox.label}
            </span>
          </label>
        );
      })}
    </div>
  );
};

export default CheckboxGroup;