

const priceStream =new EventSource('/api/price')
const priceDisplay = document.getElementById('price-display')
const connectionStatus = document.getElementById('connection-status')
const liveStatus = 'Live Price 🟢'


priceStream.onmessage = (event) => {
    const {price} = JSON.parse(event.data)
    priceDisplay.textContent = price.toFixed(2)
    if (connectionStatus.textContent !== liveStatus) {
        connectionStatus.textContent = liveStatus
    }
}
priceStream.onerror = () => {
    connectionStatus.textContent = 'Reconnecting 🔴'
}