const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Voice Chat Server is running!\n');
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (ws, req) => {
  // Läs av rummet från URL:en, t.ex. wss://://
  const url = new URL(req.url, `http://${req.headers.host}`);
  ws.room = url.searchParams.get('room') || 'global';

  ws.on('message', (data, isBinary) => {
    // Skicka ljudet vidare BARA till spelare i samma rum
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN && client.room === ws.room) {
        client.send(data, { binary: isBinary });
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
