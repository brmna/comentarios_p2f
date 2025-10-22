import pool from '@/lib/db';

export async function GET(req) {
    try {
        const result = await pool.query('SELECT * FROM comentarios');
        
        return Response.json({
            data: result.rows,
            message: 'List of comments',
        }, { status: 200 })

    } catch (error) {
        console.log('List comments error', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}

export async function POST(req) {
    try {
        const { name, body } = await req.json();
        
        if (!name || !body) {
            return new Response('Missing required fields', { status: 400 });
        }
        
        const result = await pool.query('INSERT INTO comentarios (name, body) VALUES ($1, $2) RETURNING *',
            [name, body || null]
        );
        
        return Response.json({
            data: result.rows[0],
            message: "Comment created successfully",
        }, { status: 201 });
    
    } catch (error) {
        console.log('Create comment error', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}