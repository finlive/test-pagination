import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Button({ active = false, className = "", children, ...props }: ButtonProps) {
	return (
		<button
			className={`
        px-4 py-2 text-sm font-medium border rounded-xl transition-all duration-200 cursor-pointer
        ${
		active
			? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200"
			: "bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm"
		}
        disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none
        ${className}
      `.trim()}
			{...props}
		>
			{children}
		</button>
	);
}
