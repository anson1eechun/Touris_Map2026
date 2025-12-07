interface Env {
    AI: any;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const { request, env } = context;
    try {
        const { text } = await request.json() as { text: string };

        // System prompt to force JSON output
        const messages = [
            { role: "system", content: "You are a travel assistant. Convert the user's travel plans into a JSON array of waypoints. Each waypoint should have: name, description, activity_type, and estimated_time. Output ONLY valid JSON. No markdown formatting." },
            { role: "user", content: text }
        ];

        const response = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
            messages,
        });

        // Attempt to parse the response to ensure it's JSON (or just pass it through)
        // The model might return a string, we need to handle that.
        // robust parsing is tricky without more code, but for now we pass the raw response
        // or try to extract JSON.

        return Response.json(response);

    } catch (err) {
        return Response.json({ error: "AI processing failed" }, { status: 500 });
    }
}
