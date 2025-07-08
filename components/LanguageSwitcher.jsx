export default function LanguageSwitcher() {
    return (
        <div className="flex items-center space-x-2 text-sm">
            <button className="px-2 py-1 bg-black text-white rounded transition-colors cursor-pointer">
                EN
            </button>
            <span className="text-gray-400">|</span>
            <button className="px-2 py-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
                বাং
            </button>
        </div>
    );
}
