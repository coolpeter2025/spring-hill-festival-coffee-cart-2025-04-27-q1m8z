// Opens the sticker app to phones on the same Wi-Fi. No packages to install: node server.js
'use strict';
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const PORT = Number(process.env.PORT) || 4600;
http.createServer((req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  fs.createReadStream(path.join(__dirname, 'sticker_printer_v5.html')).pipe(res);
}).on('error', e => { console.error(e.code === 'EADDRINUSE' ? 'Already running. Close the other window first.' : e.message); process.exit(1); })
  .listen(PORT, () => {
    console.log(`\nSticker app is running. Keep this window open.\n\n  On this computer:  http://localhost:${PORT}`);
    for (const n of Object.values(os.networkInterfaces()).flat()) if (n.family === 'IPv4' && !n.internal) console.log(`  On your phone:     http://${n.address}:${PORT}`);
  });
