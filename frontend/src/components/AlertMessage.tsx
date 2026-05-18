import { ReactNode } from "react";

type AlertType = "error" | "warning" | "success" | "info";

interface AlertMessageProps {
  type: AlertType;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
}

export default function AlertMessage({ type, title, children, onClose }: AlertMessageProps) {
	const styles: Record<AlertType, string> = {
		error: "bg-red-50 border-red-200 text-red-800",
		warning: "bg-amber-50 border-amber-200 text-amber-800",
		success: "bg-emerald-50 border-emerald-200 text-emerald-800",
		info: "bg-blue-50 border-blue-200 text-blue-800",
	};

	const icons: Record<AlertType, ReactNode> = {
		error: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
		),
		warning: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
			</svg>
		),
		success: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
		),
		info: (
			<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
		),
	};

	return (
		<div
			role="alert"
			className={`flex gap-3 p-4 border rounded-2xl animate-fade-in-up ${styles[type]}`}
		>
			<div className="shrink-0">{icons[type]}</div>
			<div className="flex-1">
				{title && <h4 className="text-sm font-bold mb-1">{title}</h4>}
				<div className="text-sm font-medium leading-relaxed">{children}</div>
			</div>
			{onClose && (
				<button
					onClick={onClose}
					className="shrink-0 hover:opacity-70 transition-opacity"
					aria-label="Fermer l'alerte"
				>
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			)}
		</div>
	);
}
