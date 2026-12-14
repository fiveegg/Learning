import { sendResponse } from "../utils/sendResponse.js"
import { json as readJsonBody } from 'node:stream/consumers'
import { appendFile, mkdir } from 'node:fs/promises'

const purchasesFile = new URL('../data/purchases.txt', import.meta.url)
await mkdir(new URL('.', purchasesFile), { recursive: true })


const basePrice = 2300
const quoteIntervalMs = 2000
let currentPrice = basePrice
let nextPriceUpdateAt = 0

export function getPrice(){
    const now = Date.now()

    if(now >= nextPriceUpdateAt){
        const offset = (Math.floor(Math.random() * 201) - 100) / 100
        currentPrice = basePrice + offset
        nextPriceUpdateAt = now + quoteIntervalMs
    }

    return currentPrice
}


export function handlePriceStream(res){
    res.statusCode = 200
    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")
    const timer = setInterval( () => {
        const price = getPrice()
        res.write(`data: ${JSON.stringify({ price })}\n\n`)
    },2000)
    res.once('close', () => clearInterval(timer))
}

export async function handleInvest(req, res){
    let body
    try{
        body = await readJsonBody(req)
    }catch{
        return sendResponse(res, 400, 'application/json', JSON.stringify({
            error: 'Invalid JSON request body.'
        }))
    }
    const amount = body?.amount  
    if (!Number.isFinite(amount) || amount <= 0) {
        return sendResponse(res, 400, 'application/json', JSON.stringify({
            error: 'Amount must be a positive number.'
        }))
    }
    const price = currentPrice
    const purchase = {
        amount,
        price,
        ounces: amount / price,
        purchasedAt: new Date().toISOString()
    }
    
    const payload = JSON.stringify(purchase)

    try{
        await appendFile(purchasesFile, `${payload}\n`, 'utf8')
    }catch{
        return sendResponse(res, 500, 'application/json', JSON.stringify({
            error: 'Unable to save purchase.'
        }))
    }
    return sendResponse(res, 200, 'application/json', payload)
}