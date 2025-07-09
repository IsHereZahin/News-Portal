export default function Footer({ dictionary }) {
    return (
        <footer className="bg-white border-t border-gray-200 mt-16 py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-sm text-gray-600">
                    © {dictionary.year}{" "}
                    <a
                        href="#"
                        title={dictionary.siteName}
                        className="text-gray-600 hover:underline"
                    >
                        {dictionary.siteName}
                    </a>
                    . {dictionary.allRights}
                </p>
            </div>
        </footer>
    );
}