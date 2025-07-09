export default function CommentCount({ dictionary, count }) {
    return (
        <span className="text-sm text-gray-600">{count} {dictionary.comments}</span>
    );
}