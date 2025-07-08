export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-100 dark:bg-neutral-900 px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-7xl font-bold text-gray-900 dark:text-white mb-4">
          404!
        </h1>

        <p className="text-2xl text-gray-700 dark:text-gray-300 mb-6">
          The page you are looking for is not found!
        </p>
      </div>
    </section>
  );
}
