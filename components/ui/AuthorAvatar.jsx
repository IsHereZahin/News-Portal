import Image from 'next/image';

export default function AuthorAvatar({ src, alt = "Author Avatar", size = 24 }) {
    return (
        <div
            className="bg-gray-200 rounded-full overflow-hidden"
            style={{ width: size, height: size }}
        >
            <Image
                src={src}
                alt={alt}
                width={size}
                height={size}
            />
        </div>
    );
}