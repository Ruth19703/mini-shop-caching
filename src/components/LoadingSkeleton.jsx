function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="mb-4 h-48 rounded-lg bg-gray-200" />

          <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />

          <div className="mb-4 h-4 w-1/2 rounded bg-gray-200" />

          <div className="h-9 w-full rounded-lg bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
