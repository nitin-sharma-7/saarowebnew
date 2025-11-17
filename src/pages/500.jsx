export default function Custom500() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center p-10">
      <div>
        <h1 className="text-3xl font-semibold">Server Error</h1>
        <p className="text-gray-600 mt-2">Something went wrong. Please try again later.</p>
      </div>
    </div>
  );
}
