// Experiment 6: Express.js server serving separate HTML files via fs module
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

function serveHtml(res, fileName) {
  const filePath = path.join(__dirname, 'pages', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading HTML page.');
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(data);
  });
}

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}/`);
});
