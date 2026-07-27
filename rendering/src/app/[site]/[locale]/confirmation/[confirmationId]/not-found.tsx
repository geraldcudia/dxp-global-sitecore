export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-2xl font-bold text-base-brand">
          Booking confirmation not found
        </h1>
        <p className="mt-4 font-body text-base text-gray-600">
          We couldn&apos;t find a booking with this confirmation ID. Please
          check your confirmation email or contact support.
        </p>
      </div>
    </div>
  );
}
