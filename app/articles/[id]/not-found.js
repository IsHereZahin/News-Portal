"use client";

import { useRouter, useParams } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-100 dark:bg-neutral-900 px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-7xl font-bold text-gray-900 dark:text-white mb-4">
          404!
        </h1>

        <p className="text-2xl text-gray-700 dark:text-gray-300 mb-6">
          This article with <strong>{id}</strong> id was not found!
        </p>

        <button
          onClick={() => router.back()}
          className="px-5 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition cursor-pointer"
        >
          Go Back
        </button>
      </div>
    </section>
  );
}