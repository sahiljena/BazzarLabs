export const timeAgo = (timestamp: string) => {
    const now = new Date();
    const past = new Date(timestamp);
    const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        day: 86400,
        hour: 3600,
        minute: 60,
        second: 1
    };

    for (const [unit, value] of Object.entries(intervals)) {
        const count = Math.floor(seconds / value);
        if (count >= 1) {
            if (unit === "month" && count >= 12) {
                const years = Math.floor(count / 12);
                const remainingMonths = count % 12;
                return remainingMonths > 0
                    ? `${years} years, ${remainingMonths} months ago`
                    : `${years} years ago`;
            }
            return `${count} ${unit}${count > 1 ? "s" : ""} ago`;
        }
    }

    return "just now";
}