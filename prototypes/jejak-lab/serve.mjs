import http from "node:http";
import { readFile } from "node:fs/promises";

const routes = new Map([
  ...["/", "/peel", "/cut", "/layers", "/finish", "/track"].map(route =>
    [route, ["index.html", "text/html"]]),
  ["/lab.css", ["lab.css", "text/css"]],
  ["/lab.js", ["lab.js", "text/javascript"]],
  ["/car.png", ["../../public/images/sticker-ferrari-pink.png", "image/png"]],
]);

http.createServer(async (req, res) => {
  const file = routes.get(req.url.split("?")[0]);
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  try {
    const content = await readFile(new URL(file[0], import.meta.url));
    res.writeHead(200, { "Content-Type": file[1] + (file[1].startsWith("text/") ? "; charset=utf-8" : "") });
    res.end(content);
  } catch {
    res.writeHead(500).end();
  }
}).listen(4186, "127.0.0.1", () => console.log("Jejak Lab: http://localhost:4186"));
