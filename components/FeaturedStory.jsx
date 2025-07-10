import { getDictionary } from "@/app/[lang]/dictionaries";
import { truncateText } from "@/utils/truncateText";
import Image from "next/image";
import Link from "next/link";
import AuthorAvatar from "./ui/AuthorAvatar";
import AuthorName from "./ui/AuthorName";
import PublishedTime from "./ui/PublishedTime";
import { calculateReadTime } from "@/utils/readTime";
import ReadTimeBadge from "./ui/ReadTimeBadge";

export default async function FeaturedStory({ article, lang }) {
    const { article_id, title, description, content, pubDate, author, avatar, comments, category, image_url } = article;
    const dictionary = await getDictionary(lang);

    return (
        <section className="mb-12">
            <article className="bg-white rounded-lg shadow-sm overflow-hidden news-card">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="order-2 lg:order-1 p-8">
                        <div className="flex items-center space-x-4 mb-4">
                            <span className="px-3 py-1 bg-black text-white text-xs rounded-full">
                                {category}
                            </span>
                            <ReadTimeBadge readTime={calculateReadTime(title, description, content)} dictionary={dictionary} />
                        </div>
                        <Link href={`/${lang}/articles/${article_id}`} className="text-3xl lg:text-4xl font-normal leading-tight mb-4">
                            {title}
                        </Link>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {truncateText(description, 300) || "No description available."}
                        </p>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <AuthorAvatar
                                    src={avatar || "/assets/avatar/avatar-2.png"}
                                    alt={author || "Author"}
                                    size={32}
                                />
                                <div>
                                    <AuthorName name={author || "Unknown Author"} />
                                    <PublishedTime date={pubDate} />
                                </div>
                            </div>
                            <Link
                                href={`${lang}/articles/${article_id}`}
                                className="text-sm hover:text-gray-600 transition-colors"
                            >
                                {dictionary.readMore} →
                            </Link>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="relative w-full h-64 lg:h-full">
                            <Image
                                src={image_url || "/assets/placeholder.jpg"}
                                alt={title || "Featured image"}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </article>
        </section>
    );
}
