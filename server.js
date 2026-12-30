const http = require('http');
const net = require('net');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 8080;
const TARGET_HOST = 'elmanetwork.mcsh.io';
const TARGET_PORT = Number(process.env.TARGET_PORT || 25565);

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({
    status: 'ok',
    server: `${TARGET_HOST}:${TARGET_PORT}`,
    message: 'ElmaNetwork WebSocket -> TCP proxy calisiyor.'
  }));
});

const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  const tcp = net.createConnection({ host: TARGET_HOST, port: TARGET_PORT });

  tcp.on('data', (chunk) => {
    if (ws.readyState === ws.OPEN) {
      ws.send(chunk);
    }
  });

  ws.on('message', (data) => {
    if (!tcp.destroyed) {
      tcp.write(Buffer.isBuffer(data) ? data : Buffer.from(data));
    }
  });

  const cleanup = () => {
    if (!tcp.destroyed) tcp.destroy();
    if (ws.readyState === ws.OPEN || ws.readyState === ws.CONNECTING) {
      ws.close();
    }
  };

  tcp.on('error', cleanup);
  tcp.on('close', cleanup);
  ws.on('error', cleanup);
  ws.on('close', cleanup);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`ElmaNetwork proxy listening on :${PORT} -> ${TARGET_HOST}:${TARGET_PORT}`);
});
