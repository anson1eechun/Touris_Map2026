interface Env {
    DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const { params, env } = context;
    const id = params.id;

    const project = await env.DB.prepare("SELECT * FROM projects WHERE id = ?").bind(id).first();

    if (!project) {
        return Response.json({ error: "Project not found" }, { status: 404 });
    }

    const waypoints = await env.DB.prepare("SELECT * FROM waypoints WHERE project_id = ? ORDER BY order_index ASC").bind(id).all();

    return Response.json({ ...project, waypoints: waypoints.results });
}
