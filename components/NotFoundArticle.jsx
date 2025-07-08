'use client';

import SearchNotFoundIcon from "./ui/SearchNotFoundIcon";

export default function NotFoundArticle() {
    return (
        <div className="max-w-xl mx-auto px-6 py-20 text-center text-gray-700">
            <SearchNotFoundIcon />
            <h1 className="text-4xl font-bold mb-3">Oops! No Articles Found</h1>
            <p className="text-gray-500 mb-8">
                We couldn&#39;t find any articles to display right now. Please check back later or try refreshing the page.
            </p>

            <button
                onClick={() => window.location.reload()}
                className="px-8 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
            >
                Refresh Page
            </button>
        </div>
    );
}