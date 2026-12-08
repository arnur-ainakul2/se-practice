import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url)).replace(/[\\/]+$/, "");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
};

createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.slice(1);
  const filePath = resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Content-Type", mimeTypes[extname(filePath)] ?? "application/octet-stream");
  const stream = createReadStream(filePath);
  stream.on("error", () => response.writeHead(404).end("Not found"));
  stream.pipe(response);
}).listen(8000, "127.0.0.1", () => {
  console.log("Task Due Date Checker: http://127.0.0.1:8000");
});
