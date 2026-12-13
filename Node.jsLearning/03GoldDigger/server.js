import http, { createServer } from 'node:http'
import path from 'node:path'
import { readFile } from 'node:fs/promises'
import {getContentType} from './utils/getContentType.js'


const PORT = 8000
const publicDir = path.join(import.meta.dirname, 'public')

const server = http.createServer( async (req, res) => {
  const {pathname} = new URL(req.url, 'http://localhost')
  const filename = pathname === '/' ? 'index.html' : pathname
  const filePath = path.join(publicDir, filename)
  
  try{
    const content = await readFile(filePath)
    const ext = path.extname(filePath).toLowerCase()
    const contentType = getContentType(ext)

    res.setHeader('content-Type', contentType)
    res.statusCode = 200
    res.end(content)
  }catch(err){
    res.statusCode = err.code === 'ENOENT' || err.code === 'EISDIR' ? 404 : 500
    res.end(console.log(err))
  }
})
server.listen(PORT, () => {console.log((`Connected on port: ${PORT}`))})