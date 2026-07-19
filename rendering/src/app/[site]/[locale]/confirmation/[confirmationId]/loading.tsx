export default function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <div className="h-[280px] w-full animate-pulse bg-gray-200" />

      <div className="mx-auto w-full max-w-[666px] px-0 py-10">
        <div className="space-y-6 py-10">
          <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
          <div className="h-6 w-64 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-80 animate-pulse rounded bg-gray-200" />

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-24 animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-24 animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-32 animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t py-10">
          <div className="h-5 w-32 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-64 animate-pulse rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
