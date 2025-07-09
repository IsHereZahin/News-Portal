"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useMemo } from "react";

export default function LanguageSwitcher({ lang }) {
    const router = useRouter();
    const pathname = usePathname();

    // supported languages
    const languages = useMemo(() => [
        { code: "en", label: "EN" },
        { code: "bn", label: "বাং" },
    ], []);

    // get current language
    const found = languages.find((lang) => pathname.startsWith(`/${lang.code}`));
    const [selectedLanguage, setSelectedLanguage] = useState(found ?? languages[0]);

    // update language on pathname change
    useEffect(() => {
        const currentLang = languages.find((lang) => pathname.startsWith(`/${lang.code}`));
        if (currentLang) setSelectedLanguage(currentLang);
    }, [pathname, languages]);

    // handle language change
    const handleLanguageChange = (code) => {
        if (code === selectedLanguage.code) return;

        const pathWithoutLang = pathname.replace(/^\/(en|bn)/, ""); // remove lang prefix
        router.push(`/${code}${pathWithoutLang || "/"}`);
    };

    return (
        <div className="flex items-center space-x-2 text-sm">
            <button
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 rounded transition-colors cursor-pointer ${selectedLanguage.code === "en"
                        ? "bg-black text-white"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
            >
                EN
            </button>
            <span className="text-gray-400">|</span>
            <button
                onClick={() => handleLanguageChange("bn")}
                className={`px-2 py-1 rounded transition-colors cursor-pointer ${selectedLanguage.code === "bn"
                        ? "bg-black text-white"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
            >
                বাং
            </button>
        </div>
    );
}