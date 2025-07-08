import fs from "fs/promises";
import path from "path";

export async function getArticles() {
    const filePath = path.join(process.cwd(), "data", "data.json");
    const fileContents = await fs.readFile(filePath, "utf-8");
    const articles = JSON.parse(fileContents);
    return articles;
}