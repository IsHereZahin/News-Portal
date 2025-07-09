import Modal from "@/components/Modal";
import ModalDetails from "@/components/ModalDetails";
import { getArticles } from "@/data/getData";

export default async function ArticleModalPage({ params }) {
    const { id } = params;
    const articles = await getArticles();
    const article = articles.find(article => article.article_id === id);

    return (
        <Modal>
            <ModalDetails article={article} />
        </Modal>
    );
}