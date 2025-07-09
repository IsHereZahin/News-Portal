import Image from 'next/image';
import Link from 'next/link';

export default function Logo({ dictionary, lang }) {
    return (
        <div className="flex gap-2 items-center">
            <Link href={`/${lang}`} className="flex items-center">
                <Image
                    src="/assets/logo.png"
                    alt="Logo"
                    className="w-8 h-8 inline-block mr-2"
                    width={32}
                    height={32}
                />
                <h1 className="text-xl font-bold tracking-wider">
                    {dictionary.siteName}
                </h1>
            </Link>
        </div>
    );
}
