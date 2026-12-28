// Experiment 5: Handle GET, POST, PUT, DELETE routes in native Node.js
const http = require('http');

const PORT = 3001;
let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' },
];

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk.toString()));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (url === '/items' && method === 'GET') {
    return sendJSON(res, 200, { items });
  }

  if (url === '/items' && method === 'POST') {
    const data = await parseBody(req);
    const newItem = { id: items.length + 1, name: data.name || 'Untitled' };
    items.push(newItem);
    return sendJSON(res, 201, { message: 'Item created', item: newItem });
  }

  if (url.startsWith('/items/') && method === 'PUT') {
    const id = Number(url.split('/')[2]);
    const data = await parseBody(req);
    const item = items.find((i) => i.id === id);
    if (!item) return sendJSON(res, 404, { message: 'Item not found' });
    item.name = data.name || item.name;
    return sendJSON(res, 200, { message: 'Item updated', item });
  }

  if (url.startsWith('/items/') && method === 'DELETE') {
    const id = Number(url.split('/')[2]);
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return sendJSON(res, 404, { message: 'Item not found' });
    const removed = items.splice(index, 1)[0];
    return sendJSON(res, 200, { message: 'Item deleted', item: removed });
  }

  return sendJSON(res, 404, { message: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/items`);
});
