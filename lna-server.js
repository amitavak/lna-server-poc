// Run:
//   node lna-server.js              -> LNA header OFF (request will be blocked)
//   node lna-server.js --allow-lna  -> LNA header ON  (request will succeed)

const http = require('http');

const allowLNA = process.argv.includes('--allow-lna');
const PORT = 8080;

http.createServer((req, res) => {
  const origin = req.headers.origin || '*';
  const isPreflight = req.method === 'OPTIONS';
  const lnaHeader = req.headers['access-control-request-private-network'];

  console.log(
    new Date().toISOString(),
    req.method.padEnd(7),
    req.url,
    '| Origin:', origin,
    '| LNA-preflight:', lnaHeader === 'true'
  );

  const corsHeaders = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
  if (allowLNA) {
    corsHeaders['Access-Control-Allow-Private-Network'] = 'true';
  }

  if (isPreflight) {
    res.writeHead(204, corsHeaders);
    res.end();
    return;
  }

  res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    ok: true,
    from: 'local-machine',
    lnaEnabled: allowLNA,
    method: req.method,
    path: req.url,
    timestamp: new Date().toISOString(),
  }));
}).listen(PORT, () => {
  console.log(`\nLNA test server listening on http://localhost:${PORT}`);
  console.log(`LNA header: ${allowLNA ? 'ON  (Access-Control-Allow-Private-Network: true)' : 'OFF (browser will block public->local requests)'}`);
  console.log(`Stop with Ctrl+C\n`);
});
