import Image from "next/image";
import ActionButtons from "./ActionButtons";
import { calculateReadTime } from "@/utils/readTime";

export default function ModalDetails({ article, dictionary }) {
    const { title, description, content, image_url } = article;

    return (
        <article className="max-w-4xl mx-auto h-screen px-4 pb-8 bg-white text-black rounded-md shadow-lg relative z-50 mt-8 overflow-scroll mb-16">
            {/* Article Header */}
            <header className="mb-8 sticky top-0 bg-white z-10 pt-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
                    {title}
                </h1>
            </header>

            {/* Article Image */}
            {image_url && (
                <div className="mb-8">
                    <Image
                        className="w-full h-auto rounded-lg shadow-sm"
                        src={image_url}
                        alt={title}
                        width={840}
                        height={480}
                    />
                </div>
            )}

            {/* Article Body */}
            <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                    {description || "No description available!"}
                </p>
                <p className="text-lg leading-relaxed mb-8">
                    {content || "No content available!"}
                </p>
            </div>

            <ActionButtons dictionary={dictionary} readTime={calculateReadTime(title, description, content)} />
        </article>
    )
}