const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text-plain' });
    res.end('Health');
  } else if (req.url === '/time') {
    res.writeHead(200, { 'content-type': 'text-plain' });
    res.end('Time');
  } else if (req.url === '/echo') {
    res.writeHead(200, { 'content-type': 'text-plain' });
    res.end('Echo');
  } else {
    res.writeHead(200, { 'content-type': 'text-plain' });
    res.end('Hello From Node.js!');
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}; press Cltr+C to terminate`);
});
