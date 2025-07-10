"use client";

import { useState } from "react";
import BookmarkIcon from "./icons/BookmarkIcon";
import ClockIcon from "./icons/ClockIcon";
import ShareIcon from "./icons/ShareIcon";

export default function ActionButtons({ dictionary, readTime = "7" }) {
    const [shared, setShared] = useState(false);

    async function handleShare() {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: document.title,
                    text: dictionary.shareText,
                    url: window.location.href,
                });
                setShared(true);
            } catch (err) {
                console.error(dictionary.shareFailed, err);
            }
        } else {
            alert(dictionary.shareNotSupported);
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
                <span>{shared ? dictionary.shared : dictionary.share}</span>
            </button>

            <button
                className="flex items-center space-x-2 text-sm hover:text-gray-600 transition-colors"
                aria-label="Bookmark article"
                onClick={() => alert(`${dictionary.bookmarkComingSoon}!`)}
                type="button"
            >
                <BookmarkIcon />
                <span>{dictionary.bookmark}</span>
            </button>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
                <ClockIcon />
                <span>{readTime}{" "}{dictionary.minRead}</span>
            </div>
        </div>
    );
}