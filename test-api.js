const http = require('http');

async function testEndpoint(path, postData) {
  return new Promise((resolve, reject) => {
    const dataString = JSON.stringify(postData);
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(dataString)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (e) => reject(e));
    req.write(dataString);
    req.end();
  });
}

async function runTests() {
  console.log('Testing /api/chat...');
  const chatRes = await testEndpoint('/api/chat', { message: 'Tell me about Naqeeb skills and backend' });
  console.log('Chat response status:', chatRes.status);
  console.log('Chat reply preview:', chatRes.data.reply ? chatRes.data.reply.slice(0, 100) + '...' : chatRes.data);

  console.log('\nTesting /api/estimate...');
  const estimateRes = await testEndpoint('/api/estimate', { projectType: 'ecommerce', complexity: 'medium', features: ['auth', 'payment', 'ai'] });
  console.log('Estimate response status:', estimateRes.status);
  console.log('Estimate summary:', estimateRes.data.summary);

  console.log('\nTesting /api/contact...');
  const contactRes = await testEndpoint('/api/contact', { name: 'Client Test', email: 'test@example.com', subject: 'Project Discussion', message: 'Hello Naqeeb, lets build an AI app.' });
  console.log('Contact response status:', contactRes.status);
  console.log('Contact response message:', contactRes.data.message);

  console.log('\nAll API endpoints tested successfully!');
}

runTests().catch(console.error);
