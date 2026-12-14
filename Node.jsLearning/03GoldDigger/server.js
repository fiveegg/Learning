import http, { createServer } from 'node:http'
import path from 'node:path'
import { readFile } from 'node:fs/promises'
import {getContentType} from './utils/getContentType.js'
import { sendResponse } from './utils/sendResponse.js'
import { handlePriceStream, handleInvest} from './handlers/routeHandlers.js'


const PORT = 8000
const publicDir = path.join(import.meta.dirname, 'public')

const server = http.createServer( async (req, res) => {
  const {pathname} = new URL(req.url, 'http://localhost')
  const filename = pathname === '/' ? 'index.html' : pathname
  const filePath = path.join(publicDir, filename)
  if(req.url === '/api/price' && req.method === 'GET'){
    return  handlePriceStream(res)
  }else if(req.method === 'POST' && pathname === '/api/invest') {
    return handleInvest(req, res)
  }
  try{
    const content = await readFile(filePath)
    const ext = path.extname(filePath).toLowerCase()
    const contentType = getContentType(ext)

    sendResponse(res, 200, contentType, content)
  }catch(err){
    res.statusCode = err.code === 'ENOENT' || err.code === 'EISDIR' ? 404 : 500
    res.end(console.log(err))
  }
})
server.listen(PORT, () => {console.log((`Connected on port: ${PORT}`))})