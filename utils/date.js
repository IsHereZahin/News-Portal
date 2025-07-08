// formatDate("2025-06-20 23:40:18") => "Jun 20, 2025"
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date)) return "";

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

// date format (e.g. "2 days ago"),
export const getDateDifferenceFromNow = (fromDate) => {
    if (!fromDate) return "Just now";

    const from = new Date(fromDate);
    const now = new Date();

    if (isNaN(from)) return "Just now";

    const differenceInSeconds = Math.floor((now - from) / 1000);
    const differenceInYears = (now - from) / (1000 * 60 * 60 * 24 * 365);

    if (differenceInSeconds < 5) {
        return "Just now";
    }

    if (differenceInYears >= 2) {
        return formatDate(fromDate);
    }

    const intervals = [
        { label: "year", seconds: 3600 * 24 * 365 },
        { label: "month", seconds: 3600 * 24 * 30 },
        { label: "day", seconds: 3600 * 24 },
        { label: "hour", seconds: 3600 },
        { label: "minute", seconds: 60 },
        { label: "second", seconds: 1 },
    ];

    for (const interval of intervals) {
        const count = Math.floor(differenceInSeconds / interval.seconds);
        if (count >= 1) {
            return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
        }
    }

    return "Just now";
};
