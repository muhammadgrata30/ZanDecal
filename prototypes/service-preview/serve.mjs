import http from "node:http";

const upstream = { hostname: "127.0.0.1", port: 3000 };
http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(302, { Location: "/service-preview/plotter#custom-sticker" }).end();
    return;
  }
  const proxy = http.request({
    ...upstream,
    method: req.method,
    path: req.url,
    headers: { ...req.headers, host: "localhost:3000" },
  }, response => {
    res.writeHead(response.statusCode, response.headers);
    response.pipe(res);
  });
  proxy.on("error", () => res.writeHead(502).end("Zan Decal preview requires the local Next.js server on port 3000."));
  res.on("close", () => proxy.destroy());
  req.pipe(proxy);
}).listen(4191, "127.0.0.1", () => console.log("Service preview: http://localhost:4191"));
