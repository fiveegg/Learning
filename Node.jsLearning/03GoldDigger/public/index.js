

const priceStream =new EventSource('/api/price')
const priceDisplay = document.getElementById('price-display')
const connectionStatus = document.getElementById('connection-status')
const liveStatus = 'Live Price 🟢'
const investBtn = document.getElementById('invest-btn')
const investAmount = document.getElementById('investment-amount')
const investmentSummary = document.getElementById('investment-summary')
const investmentDialog = document.querySelector('investment-summary')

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

investBtn.form.addEventListener('submit' ,async (event) => {
    event.preventDefault()
    try{
        const res = await fetch('/api/invest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: investAmount.valueAsNumber })
        })
        if(!res.ok){
            throw new Error(`Purchase request failed with status ${response.status}`)
        }
        const { amount, ounces } = await res.json()
        investmentSummary.textContent = `You just bought ${ounces.toFixed(4)} ozt for £${amount.toFixed(2)}.`
        investmentDialog.showModal()
    }catch(err){
        window.alert('Unable to confirm your purchase.')
    }    
})

investmentDialog.querySelector('button').addEventListener('click', () => {
    investmentDialog.close()
})