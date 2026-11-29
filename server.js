const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;

// HTTP-svar så Render och UptimeRobot ser att servern lever
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Voice Chat Server is running!\n');
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  ws.on('message', (data, isBinary) => {
    // Skicka ljudpaketet vidare till alla andra anslutna spelare
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
