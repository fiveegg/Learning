import Die from './Die.jsx'
import React from 'react'

export default function App() {
  const [dice, setDice] = React.useState(generateAllNewDice())
  function generateAllNewDice() {
      return new Array(10)
          .fill(0)
          .map(() => Math.ceil(Math.random() * 6))
  }

  const diceElements = dice.map(num => <Die value={num} />)
  function rollDice() {
    setDice(generateAllNewDice())
  }
  return (
    <main>
      <div className="dice-container">
        {diceElements}
      </div>
      <button className="rollDice" onClick={rollDice}>Roll Dice</button>
    </main>
  )
}
