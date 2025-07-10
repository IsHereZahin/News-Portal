import { getDateDifferenceFromNow } from "@/utils/date";
import Image from "next/image";
import ActionButtons from "./ActionButtons";
import { calculateReadTime } from "@/utils/readTime";

export default function ArticleDetails({ article, dictionary }) {
    const { article_id, title, description, content, pubDate, author, avatar, comments, category, image_url } = article;

    return (
        <main className="max-w-7xl mx-auto px-4 py-8 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <article className="lg:col-span-3">
                    <header className="mb-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
                            {title}
                        </h1>
                    </header>

                    {image_url && (
                        <div className="mb-8">
                            <Image src={image_url}
                                alt="Ferris wheel against sky"
                                className="w-full h-auto rounded-lg shadow-sm"
                                width={840}
                                height={480}
                            />
                        </div>
                    )}

                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg leading-relaxed mb-6">
                            {description}
                        </p>

                        <p className="text-lg leading-relaxed mb-8">
                            {content}
                        </p>
                    </div>
                    <ActionButtons dictionary={dictionary} readTime={calculateReadTime(title, description, content)} />
                </article>

                <aside className="lg:col-span-1">
                    <div className="sticky top-8 space-y-6">
                        <div>
                            <h3 className="text-lg font-medium mb-2">{dictionary.writer}: <strong>{author}</strong></h3>
                            <p className="text-sm text-gray-600 mb-4">{getDateDifferenceFromNow(pubDate)}</p>
                        </div>

                        <div>
                            <p className="text-lg font-medium mb-2">{comments || 0} {dictionary.comments}</p>
                            <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">{dictionary.joinDiscussion}</a>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">{dictionary.category}</p>
                            {Array.isArray(category) && category.length > 0 && (
                                category.map((cat) => (
                                    <p className="font-medium" key={cat}>{cat}</p>
                                ))
                            )}
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
}