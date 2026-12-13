import http, { createServer } from 'node:http'
import path from 'node:path'
import { readFile } from 'node:fs/promises'


const PORT = 8000
const htmlPath = path.join(import.meta.dirname, 'public', 'index.html')

const server = http.createServer( async (req, res) => {
  
  const content = await readFile(htmlPath)
  res.setHeader('content-Type', 'text/html')
  res.statusCode = 200
  res.end(content)


})

server.listen(PORT, () => {console.log((`Connected on port: ${PORT}`))})