const http = require('node:http');

const port = process.env.PORT || 8080;

http
  .createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Hola Mundo</h1>');
  })
  .listen(port, '0.0.0.0', () => console.log(`Servidor en el puerto ${port}`));
