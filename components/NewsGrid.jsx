import { getDictionary } from '@/app/[lang]/dictionaries';
import NewsCard from './NewsCard';

export default async function NewsGrid({ articles, lang }) {
    const dictionary = await getDictionary(lang);

    return (
        <section>
            <h2 className="text-2xl font-bold mb-8">{dictionary.latestStories}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                    <NewsCard key={article.article_id} lang={lang} article={article} />
                ))}
            </div>
        </section>
    );
}
