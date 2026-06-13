export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-center">FitHub</h1>
        <p className="mt-4 text-xl text-center">
          Track your workout consistency and reach your goals.
        </p>
        <div className="mt-8 flex gap-4">
          <div className="p-4 bg-blue-500 text-white rounded-lg shadow-lg">
            Styled with Tailwind
          </div>
        </div>
      </div>
    </main>
  );
}
