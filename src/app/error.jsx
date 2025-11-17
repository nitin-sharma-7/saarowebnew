"use client";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center p-10">
      <div>
        <h1 className="text-3xl font-semibold">Server Error</h1>
        <p className="text-gray-600 mt-2">Something went wrong. Please try again later.</p>
        <button 
          onClick={reset}
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}