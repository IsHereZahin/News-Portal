export default function ReadTimeBadge({ readTime, dictionary }) {
    return (
        <span className="text-sm text-gray-600">
            {readTime} {dictionary.minRead}
        </span>
    );
}