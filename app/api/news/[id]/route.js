import { promises as fs } from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'data.json');
let newsData = [];

// load data from file
async function loadData() {
    const jsonData = await fs.readFile(dataFilePath, 'utf-8');
    newsData = JSON.parse(jsonData);
}

// save data to file
async function saveData() {
    await fs.writeFile(dataFilePath, JSON.stringify(newsData, null, 2), 'utf-8');
}

// GET /api/news/:id
export async function GET(request, { params: { id } }) {
    await loadData();
    const newsItem = newsData.find(item => item.article_id === id);

    if (!newsItem) {
        return new Response(JSON.stringify({ message: "News item not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
        });
    }

    return new Response(JSON.stringify(newsItem), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}

// PATCH /api/news/:id
export async function PATCH(request, { params: { id } }) {
    try {
        await loadData();

        // Parse the request body
        const body = await request.json();

        // can only update title and description
        const allowedFields = ['title', 'description'];
        const fields = Object.keys(body);

        // if any field is not allowed, return error
        const invalidFields = fields.filter(field => !allowedFields.includes(field));
        if (invalidFields.length > 0) {
            return new Response(
                JSON.stringify({ message: `Invalid fields in request: ${invalidFields.join(', ')}` }),
                {
                    status: 400,
                    headers: { "Content-Type": "application/json" },
                }
            );
        }

        // find the news item index
        const index = newsData.findIndex(item => item.article_id === id);
        if (index === -1 || !newsData[index]) {
            return new Response(
                JSON.stringify({ message: "News item not found" }),
                {
                    status: 404,
                    headers: { "Content-Type": "application/json" },
                }
            );
        }

        // update the news item in memory data
        newsData[index] = {
            ...newsData[index],
            ...body
        };

        // save the updated data back to the file
        await saveData();

        // return the updated news item
        return new Response(JSON.stringify(newsData[index]), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });

    } catch (error) {
        return new Response(
            JSON.stringify({ message: "Invalid JSON or server error", error: error.message }),
            {
                status: 400,
                headers: { "Content-Type": "application/json" },
            }
        );
    }
}

// DELETE /api/news/:id
export async function DELETE(request, { params: { id } }) {
    await loadData();

    // find the news item index
    const index = newsData.findIndex(item => item.article_id === id);

    // if the news item is not found, return error
    if (index === -1 || !newsData[index]) {
        return new Response(
            JSON.stringify({ message: "News item not found" }),
            {
                status: 404,
                headers: { "Content-Type": "application/json" },
            }
        );
    }

    // delete the news item from memory data
    const deletedNewsItem = newsData.splice(index, 1)[0];

    // save updated data to the file
    await saveData();

    return new Response(
        JSON.stringify({
            message: "News item deleted successfully",
            deleted: deletedNewsItem
        }),
        {
            status: 200,
            headers: { "Content-Type": "application/json" },
        }
    );
}
