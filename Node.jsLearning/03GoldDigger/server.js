import http, { createServer } from 'node:http'


const PORT = 8000
const htmlPath = path.join(import.meta.dirname, 'public', 'index.html')

const server = http.createServer((req, res) => {
  
  res.setHeader('content-Type', 'text/html')
  res.statusCode = 200
  res.end(htmlPath)


})
