import { SelectHTMLAttributes } from "react";

export function Select({
	className = "",
	...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
	return (
		<select
			className={`
        appearance-none
        px-4 py-2 pr-10
        text-sm font-medium text-gray-700
        bg-white border border-gray-200 rounded-xl
        cursor-pointer
        shadow-sm
        transition-all duration-200
        hover:border-gray-300 hover:bg-gray-50
        focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')]
        bg-position-[right_0.75rem_center]
        bg-size-[1.25rem_1.25rem]
        bg-no-repeat
        ${className}
      `.trim()}
			{...props}
		/>
	);
}
