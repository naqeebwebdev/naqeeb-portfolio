const http = require('http');

const routes = [
  '/',
  '/index.html',
  '/about.html',
  '/about',
  '/skills.html',
  '/skills',
  '/projects.html',
  '/projects',
  '/ai-hub.html',
  '/ai-hub',
  '/contact.html',
  '/contact',
  '/assets/profile.jpg'
];

async function checkRoute(route) {
  return new Promise((resolve) => {
    http.get(`http://localhost:5000${route}`, (res) => {
      resolve({ route, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ route, status: 'ERROR', error: err.message });
    });
  });
}

async function verifyAll() {
  console.log('Testing Multi-Page routes...');
  for (const r of routes) {
    const result = await checkRoute(r);
    console.log(`Route: ${result.route.padEnd(20)} -> Status: ${result.status}`);
  }
}

verifyAll();
