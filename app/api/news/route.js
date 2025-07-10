import { promises as fs } from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'data.json');

// GET /api/news
export async function GET() {
    const jsonData = await fs.readFile(dataFilePath, 'utf-8');
    const data = JSON.parse(jsonData);

    return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
}

// extra api endpoints for testing
// POST /api/news
export async function POST(request) {
    try {
        const body = await request.json();

        // required fields
        const requiredFields = ['title', 'description', 'content'];
        // allowed fields
        const allowedFields = [
            'title',
            'description',
            'content',
            'author',
            'category',
            'image_url',
            'avatar',
        ];

        // if any field is missing, return error
        const missing = requiredFields.filter(field => !body[field]);
        if (missing.length > 0) {
            return new Response(
                JSON.stringify({ message: `Missing fields: ${missing.join(', ')}` }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // if any field is not allowed, return error
        const invalidFields = Object.keys(body).filter(field => !allowedFields.includes(field));
        if (invalidFields.length > 0) {
            return new Response(
                JSON.stringify({ message: `Invalid fields in request: ${invalidFields.join(', ')}` }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // read data from file
        const jsonData = await fs.readFile(dataFilePath, 'utf-8');
        const data = JSON.parse(jsonData);

        // create new article
        const newArticle = {
            article_id: crypto.randomUUID(),
            title: body.title,
            description: body.description,
            content: body.content,
            author: body.author || 'Anonymous',
            category: body.category || ['general'],
            image_url: body.image_url || 'https://plus.unsplash.com/premium_photo-1676446443225-0aadc4ae2aa1?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            avatar: body.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            pubDate: new Date().toISOString(),
            comments: 0,
        };

        // add new article to data
        data.push(newArticle);

        // save updated data to file
        await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');

        return new Response(JSON.stringify(newArticle), {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
        });

    } catch (error) {
        return new Response(
            JSON.stringify({ message: 'Invalid JSON or server error', error: error.message }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
