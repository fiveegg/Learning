
const basePrice = 2300
export function handlePriceStream(res){
    res.statusCode = 200
    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")
    const timer = setInterval( () => {
        const offset = (Math.floor(Math.random() * 201) - 100) / 100
        const price = basePrice + offset
        res.write(`data: ${JSON.stringify({ price })}\n\n`)
    },2000)
    res.once('close', () => clearInterval(timer))
}

