import { getDictionary } from "@/app/[lang]/dictionaries";
import { calculateReadTime } from "@/utils/readTime";
import { truncateText } from "@/utils/truncateText";
import Image from "next/image";
import Link from "next/link";
import AuthorAvatar from "./ui/AuthorAvatar";
import AuthorName from "./ui/AuthorName";
import PublishedTime from "./ui/PublishedTime";
import ReadTimeBadge from "./ui/ReadTimeBadge";

export default async function NewsCard({ article, lang }) {
    const { article_id, title, description, content, pubDate, author, avatar, comments, category, image_url } = article;
    const dictionary = await getDictionary(lang);

    return (
        <article className="bg-white rounded-lg shadow-sm overflow-hidden news-card">
            {image_url && (
                <Image
                    src={image_url}
                    alt={title || "News image"}
                    className="w-full h-48 object-cover"
                    width={840}
                    height={480}
                    priority={false}
                />
            )}
            <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                    {/* Category Tag */}
                    {Array.isArray(category) && category.length > 0 && (
                        category.map((cat) => (
                            <span
                                key={cat}
                                className="text-xs text-gray-500 bg-gray-100 px-2 py-1 mr-1 rounded"
                            >
                                {cat}
                            </span>
                        ))
                    )}

                    <ReadTimeBadge readTime={calculateReadTime(title, description, content)} dictionary={dictionary} />
                </div>

                <Link
                    href={`${lang}/articles/${article_id}`} scroll={false}
                    className="text-xl font-medium mb-3 leading-tight hover:text-black transition-colors"
                >
                    {title}
                </Link>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {truncateText(description, 120) || "No description available!"}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <AuthorAvatar src={avatar} alt={author || "Author"} size={28} />
                        <AuthorName name={author || "Unknown Author"} />
                    </div>
                    <PublishedTime date={pubDate} />
                </div>
            </div>
        </article>
    );
}