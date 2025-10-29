import { serve } from "@std/http/server";
import { serveDir } from "@std/http/file-server";
import { join } from "@std/path";

const PORT = 8000;

async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  
  // API endpoints
  if (url.pathname.startsWith('/api/')) {
    return handleAPI(req);
  }
  
  // Serve static files
  return serveDir(req, {
    fsRoot: "static",
    urlRoot: "",
  });
}

async function handleAPI(req: Request): Promise<Response> {
  const url = new URL(req.url);
  
  // Simple in-memory storage for demo
  const storage = new Map();
  
  if (url.pathname === '/api/tasks' && req.method === 'GET') {
    const tasks = Array.from(storage.values());
    return new Response(JSON.stringify(tasks), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  if (url.pathname === '/api/tasks' && req.method === 'POST') {
    const task = await req.json();
    const id = crypto.randomUUID();
    const newTask = { id, ...task, createdAt: new Date().toISOString() };
    storage.set(id, newTask);
    
    return new Response(JSON.stringify(newTask), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  return new Response('Not Found', { status: 404 });
}

console.log(`🚀 Demo app running at http://localhost:${PORT}`);
console.log(`📁 Serving files from ./static/`);

await serve(handler, { port: PORT });