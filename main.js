const http = require("http");

const PORT = 3000;

http.createServer((req, res) => {
  res.end(`Hello from PM2 cluster - PID: ${process.pid}`);
}).listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});