export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // /api/status serves the same JSON as functions/api/status.js
    if (url.pathname === "/api/status") {
      return Response.json({
        status: "ok",
        version: "1.0.0",
        time: new Date().toISOString(),
      });
    }

    // everything else comes from the files in public/
    return env.ASSETS.fetch(request);
  },
};
