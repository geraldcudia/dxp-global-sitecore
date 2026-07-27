"use client";

export default function ConfirmationError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-2xl font-bold text-base-brand">
          Something went wrong
        </h1>
        <p className="mt-4 font-body text-base text-gray-600">
          We couldn&apos;t load your booking confirmation. Please try again.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-md bg-black px-6 py-3 font-body text-sm font-semibold text-white hover:bg-gray-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
