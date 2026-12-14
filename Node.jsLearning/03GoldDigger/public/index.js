

const priceStream =new EventSource('/api/price')
const priceDisplay = document.getElementById('price-display')


priceStream.onmessage = (event) => {
    const {price} = JSON.parse(event.data)
    priceDisplay.textContent = price.toFixed(2)
}