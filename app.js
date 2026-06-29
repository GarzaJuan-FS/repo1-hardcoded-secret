const http = require("http");

const secret = "hard-coded-secret-value";
const hostname = "localhost";
const port = 3001;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(["Repo 1: Hard-coded secret", `Secret: ${secret}`].join("\n"));
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
