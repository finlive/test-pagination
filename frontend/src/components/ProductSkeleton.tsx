export default function ProductSkeleton() {
	return (
		<div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 animate-pulse">
			{/* Category badge skeleton */}
			<div className="w-20 h-5 bg-gray-200 rounded-full"></div>
      
			{/* Title skeleton */}
			<div className="flex-1 space-y-2">
				<div className="h-4 bg-gray-200 rounded w-full"></div>
				<div className="h-4 bg-gray-200 rounded w-2/3"></div>
			</div>
      
			{/* Bottom row skeleton */}
			<div className="flex items-end justify-between mt-1">
				<div className="w-16 h-7 bg-gray-200 rounded-lg"></div>
				<div className="w-12 h-3 bg-gray-200 rounded"></div>
			</div>
		</div>
	);
}
