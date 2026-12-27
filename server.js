const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;

  if (pathname !== "/" && pathname !== "/index.html") {
    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Not found");
  }

  fs.readFile(path.join(ROOT, "index.html"), (err, content) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      return res.end("Website file not found");
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("CloudKey Generator running on port " + PORT);
});
