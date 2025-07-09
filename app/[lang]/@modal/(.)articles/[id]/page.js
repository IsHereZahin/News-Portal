import { getDictionary } from "@/app/[lang]/dictionaries";
import Modal from "@/components/Modal";
import ModalDetails from "@/components/ModalDetails";
import { getArticles } from "@/data/getData";

export default async function ArticleModalPage({ params: { lang, id } }) {
    const articles = await getArticles();
    const dictionary = await getDictionary(lang);
    const article = articles.find(article => article.article_id === id);

    return (
        <Modal>
            <ModalDetails article={article} dictionary={dictionary} />
        </Modal>
    );
}