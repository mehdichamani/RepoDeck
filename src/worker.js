export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);

      if (url.pathname === "/health") {
        return Response.json({ ok: true, service: "repodeck-worker" });
      }

      if (url.pathname === "/api/repos") {
        const cacheKey = new Request(url.toString(), request);
        const cache = caches.default;
        let response = await cache.match(cacheKey);

        if (!response) {
          try {
            const headers = {
              "User-Agent": "RepoDeck-Cloudflare-Worker"
            };

            if (env.GITHUB_TOKEN) {
              headers["Authorization"] = `Bearer ${env.GITHUB_TOKEN}`;
            }

            const ghRes = await fetch("https://api.github.com/users/mehdichamani/repos?per_page=100&sort=updated", {
              headers
            });

            if (!ghRes.ok) {
              return Response.json(
                { error: "Failed to fetch repos from GitHub", status: ghRes.status },
                { status: ghRes.status }
              );
            }

            const reposData = await ghRes.json();
            const formatted = reposData.map(r => {
              let demo = r.homepage && r.homepage.trim() ? r.homepage.trim() : null;
              if (demo && !demo.startsWith('http://') && !demo.startsWith('https://')) {
                demo = `https://${demo}`;
              }
              return {
                name: r.name,
                desc: r.description || "",
                lang: r.language || "Other",
                url: r.html_url,
                demo: demo,
                forked: r.fork,
                updatedAt: r.updated_at,
                stars: r.stargazers_count
              };
            });

            response = Response.json(formatted, {
              headers: {
                "Cache-Control": "public, max-age=900, s-maxage=900",
                "Access-Control-Allow-Origin": "*"
              }
            });

            ctx.waitUntil(cache.put(cacheKey, response.clone()));
          } catch (err) {
            return Response.json({ error: err.message }, { status: 500 });
          }
        }

        return response;
      }

      return await env.ASSETS.fetch(request);
    } catch (err) {
      return new Response("Not Found", { status: 404 });
    }
  },
};
