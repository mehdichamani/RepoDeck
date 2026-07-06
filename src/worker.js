export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "digital-hub-worker" });
    }

    return new Response(
      "Digital Hub worker is live. Replace this handler with your existing worker logic.",
      {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8" },
      }
    );
  },
};
