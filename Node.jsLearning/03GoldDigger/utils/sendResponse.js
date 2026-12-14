

export function sendResponse(res, statusCode, contentType, payload){
    res.statusCode = statusCode
    res.setHeader('content-Type', contentType)
    res.end(payload)
}