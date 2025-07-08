"use client";

import { useState } from "react";
import BookmarkIcon from "./icons/BookmarkIcon";
import ClockIcon from "./icons/ClockIcon";
import ShareIcon from "./icons/ShareIcon";

export default function ActionButtons({ readTime = "7 min read" }) {
    const [shared, setShared] = useState(false);

    async function handleShare() {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: document.title,
                    text: "Check out this article!",
                    url: window.location.href,
                });
                setShared(true);
            } catch (err) {
                console.error("Share failed:", err);
            }
        } else {
            alert("Sorry, your browser doesn't support sharing.");
        }
    }

    return (
        <div className="flex items-center space-x-6 mb-8">
            <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors"
                aria-label="Share article"
            >
                <ShareIcon />
                <span>{shared ? "Shared!" : "Share"}</span>
            </button>

            <button
                className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors"
                aria-label="Bookmark article"
                onClick={() => alert("Bookmark feature coming soon!")}
                type="button"
            >
                <BookmarkIcon />
                <span>Bookmark</span>
            </button>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
                <ClockIcon />
                <span>{readTime}</span>
            </div>
        </div>
    );
}