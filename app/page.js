import FeaturedStory from "@/components/FeaturedStory";
import NewsGrid from "@/components/NewsGrid";
import NotFoundArticle from "@/components/NotFoundArticle";
import { getArticles } from "@/data/getData";

export default async function HomePage() {
  const articles = await getArticles();

  const featuredStory =
    articles.find(
      (article) => article.article_id === "8f1279033b912bb401ced9a28a6cec59"
    ) || articles[0];

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {articles.length > 0 ? (
        <>
          <FeaturedStory article={featuredStory} />
          <NewsGrid articles={articles} />
        </>
      ) : (
        <NotFoundArticle />
      )}
    </main>
  );
}
