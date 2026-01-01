import { Hono } from "hono";
import { serve } from "@hono/node-server";

const app = new Hono();

app.get("/health", (c) =>
    c.json({ ok: true })
);

app.post("/question", async (c) => {
    const body = await c.req.json()
    console.log(body);
    return c.json({ ok: true, body })
})

serve({ fetch: app.fetch, port: 8080 }, (info) => {
    console.log(`🔥 Hono server is running on http://localhost:${info.port}`);
});

