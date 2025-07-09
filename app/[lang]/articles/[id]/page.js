import ArticleDetails from "@/components/ArticleDetails";
import { getArticles } from "@/data/getData";
import { notFound } from "next/navigation";
import { getDictionary } from "../../dictionaries";

export default async function ArticleDetailsPage({ params: { lang, id } }) {
    const articles = await getArticles();
    const dictionary = await getDictionary(lang);
    const article = articles.find((a) => a.article_id === id);

    if (!article) {
        notFound();
    }

    return <ArticleDetails article={article} dictionary={dictionary} />;
}