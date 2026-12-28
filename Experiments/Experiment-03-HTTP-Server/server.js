// Experiment 3: Basic HTTP server using http.createServer()
// Responds with "Hello World", custom headers, and explicit status code
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Powered-By': 'Node.js HTTP Module',
    'X-Experiment': 'Experiment-03',
  });
  res.end('Hello World');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
