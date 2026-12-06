import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const publicRoot = resolve(root, "public");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;
  if (pathname === "/manus-routes.json") {
    try {
      const data = await readFile(resolve(publicRoot, "manus-routes.json"));
      response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache" });
      response.end(data);
    } catch {
      response.writeHead(500);
      response.end("Route manifest unavailable");
    }
    return;
  }
  if (pathname === "/" || pathname.startsWith("/product/") || ["/menu", "/about", "/contact", "/cart"].includes(pathname)) {
    try {
      const html = await readFile(resolve(root, "index.html"));
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
      response.end(html);
    } catch {
      response.writeHead(500);
      response.end("Nutri Bite could not load.");
    }
    return;
  }
  let base = root;
  let relativePath = pathname.slice(1);
  if (pathname.startsWith("/assets/")) {
    base = publicRoot;
    relativePath = pathname.slice(1);
  }
  let safePath;
  try {
    safePath = resolve(base, decodeURIComponent(relativePath));
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }
  if (!(safePath === base || safePath.startsWith(base + sep))) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  try {
    const data = await readFile(safePath);
    response.writeHead(200, { "Content-Type": mimeTypes[extname(safePath).toLowerCase()] || "application/octet-stream" });
    response.end(data);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, "0.0.0.0", () => console.log(`Nutri Bite listening on ${port}`));
