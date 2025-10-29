import { createServer } from 'http';
import { readFile, stat } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = 8000;
const STATIC_DIR = join(__dirname, 'static');

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.ttl': 'text/turtle',
  '.txt': 'text/plain'
};

// Simple in-memory storage for demo
const storage = new Map();

async function serveStatic(filePath, res) {
  try {
    const fullPath = join(STATIC_DIR, filePath);
    const stats = await stat(fullPath);
    
    if (stats.isFile()) {
      const ext = extname(fullPath);
      const mimeType = mimeTypes[ext] || 'application/octet-stream';
      
      const content = await readFile(fullPath);
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(content);
      return true;
    }
  } catch (error) {
    return false;
  }
  return false;
}

async function handleAPI(req, res) {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  if (url.pathname === '/api/tasks' && req.method === 'GET') {
    const tasks = Array.from(storage.values());
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(tasks));
    return;
  }
  
  if (url.pathname === '/api/tasks' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const task = JSON.parse(body);
        const id = crypto.randomUUID();
        const newTask = { id, ...task, createdAt: new Date().toISOString() };
        storage.set(id, newTask);
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(newTask));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }
  
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  
  // Handle API routes
  if (url.pathname.startsWith('/api/')) {
    await handleAPI(req, res);
    return;
  }
  
  // Serve static files
  let filePath = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  
  const served = await serveStatic(filePath, res);
  if (!served) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`🚀 JSS Demo App running at http://localhost:${PORT}`);
  console.log(`📁 Serving files from ${STATIC_DIR}`);
  console.log(`\n🎯 Open http://localhost:${PORT} in your browser to see the demo!`);
});