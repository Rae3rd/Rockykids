const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '127.0.0.1';
const port = 8000;

const server = http.createServer((req, res) => {
  // Get the URL path
  let url = req.url;
  
  // Default to the main HTML file for the root path
  if (url === '/') {
    url = '/online_viewer_net (1).htm';
  }
  
  // Map paths to files
  if (url === '/pages/meetup') {
    url = '/meetup.html';
  }
  
  // Get the file extension
  const extname = String(path.extname(url)).toLowerCase();
  
  // Define content types based on file extension
  const contentTypes = {
    '.htm': 'text/html',
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml'
  };
  
  // Set the content type
  const contentType = contentTypes[extname] || 'text/html';
  
  // Remove the leading slash from the URL to get the file path
  const filePath = path.join(__dirname, url.replace(/^\//, ''));
  
  // Read the file
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Page not found
        res.writeHead(404);
        res.end(`File not found: ${url}`);
      } else {
        // Server error
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      // Success
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log(`Available pages:`);
  console.log(`- Main page: http://${hostname}:${port}/`);
  console.log(`- Meetup page: http://${hostname}:${port}/meetup.html`);
  console.log(`- Private Hangout: http://${hostname}:${port}/private-hangout.html`);
  console.log(`- Meet and Greet: http://${hostname}:${port}/meet-and-greet.html`);
  console.log(`- Premium Membership: http://${hostname}:${port}/premium-membership.html`);
});