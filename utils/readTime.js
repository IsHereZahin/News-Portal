export function calculateReadTime(title = '', description = '', content = '') {
    const wordsPerMinute = 200;
    const totalText = `${title} ${description} ${content}`;

    const wordCount = totalText.trim().split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);

    return `${minutes}`;
}