import { getArticles } from "@/data/getData";
import PodcastIcon from "./icons/PodcastIcon";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

export default async function Header({ dictionary, lang }) {
    const articles = await getArticles();
    const articleCount = articles.length;

    return (
        <header className="bg-white border-b border-gray-200 px-4 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Logo lang={lang} dictionary={dictionary} />

                <div className="flex items-center space-x-6">
                    {/* Subscriber Button : Students don't have to do anything with it */}
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <PodcastIcon />
                        </div>
                        <span className="text-sm font-medium">{articleCount || 0}</span>
                    </div>

                    <nav className="hidden md:flex items-center space-x-6">
                        <a
                            href="#"
                            className="text-sm hover:text-gray-600 transition-colors"
                        >
                            {dictionary.world}
                        </a>
                        <a
                            href="#"
                            className="text-sm hover:text-gray-600 transition-colors"
                        >
                            {dictionary.business}
                        </a>
                        <a
                            href="#"
                            className="text-sm hover:text-gray-600 transition-colors"
                        >
                            {dictionary.lifestyle}
                        </a>
                        <LanguageSwitcher lang={lang} />
                    </nav>
                </div>
            </div>
        </header>
    );
}