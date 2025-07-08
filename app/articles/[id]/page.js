import ArticleDetails from "@/components/ArticleDetails";
import { getArticles } from "@/data/getData";
import { notFound } from "next/navigation";

export default async function ArticleDetailsPage({ params: { id } }) {
    const articles = await getArticles();
    const article = articles.find((a) => a.article_id === id);

    if (!article) {
        notFound();
    }

    return <ArticleDetails article={article} />;
}