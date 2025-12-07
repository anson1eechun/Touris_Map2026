interface Env {
    DB: D1Database;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const { request, env } = context;
    try {
        const body = await request.json() as { name: string };
        const id = crypto.randomUUID();
        const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();

        // Insert into D1
        await env.DB.prepare(
            "INSERT INTO projects (id, name, invite_code) VALUES (?, ?, ?)"
        ).bind(id, body.name, inviteCode).run();

        return Response.json({ id, inviteCode });
    } catch (err) {
        return Response.json({ error: "Failed to create project" }, { status: 500 });
    }
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    // List all projects (for demo purposes, usually would filtering by user)
    const { env } = context;
    const { results } = await env.DB.prepare("SELECT * FROM projects ORDER BY created_at DESC").all();
    return Response.json(results);
}
