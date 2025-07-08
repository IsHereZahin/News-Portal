import { getDateDifferenceFromNow } from "@/utils/date";

export default function PublishedTime({ date }) {
    return (
        <p className="text-xs text-gray-500">{getDateDifferenceFromNow(date)}</p>
    );
}