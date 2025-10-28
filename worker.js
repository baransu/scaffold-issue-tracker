export default {
  async fetch(request, env) {
    // Get the asset from the ASSETS binding
    const response = await env.ASSETS.fetch(request);

    // For Angular routing, return index.html for any non-asset routes
    if (response.status === 404) {
      const url = new URL(request.url);
      // Don't redirect for actual asset files
      if (!url.pathname.includes(".")) {
        return env.ASSETS.fetch(new URL("/index.html", url.origin));
      }
    }

    return response;
  },
};
