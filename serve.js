// Local static server for the four Level 2 projects. No dependencies required.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.md': 'text/plain; charset=utf-8' };
const projects = ['WebDev-L2-Calculator', 'WebDev-L2-TributePage', 'WebDev-L2-ToDoWebApp', 'WebDev-L2-LoginAuthenticationSystem'];
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('Bad request'); return; }
  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': types['.html'] });
    res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OIBSIP Level 2</title><body style="font:18px system-ui;max-width:700px;margin:8vh auto;padding:20px"><h1>OIBSIP · Web Development Level 2</h1><ul>' + projects.map(p => '<li style="margin:16px 0"><a href="/' + p + '/">' + p + '</a></li>').join('') + '</ul></body></html>');
    return;
  }
  const file = path.resolve(root, '.' + pathname, pathname.endsWith('/') ? 'index.html' : '');
  const relative = path.relative(root, file);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative) || !projects.includes(relative.split(path.sep)[0])) {
    res.writeHead(404).end('Not found'); return;
  }
  fs.readFile(file, (error, content) => {
    if (error) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(content);
  });
}).listen(Number(process.env.PORT) || 8080, '127.0.0.1', () => console.log('Open http://localhost:' + (process.env.PORT || 8080)));
