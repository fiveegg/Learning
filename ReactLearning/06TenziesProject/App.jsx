import Die from './Die.jsx'
import React from 'react'
import { nanoid } from "nanoid"

export default function App() {
  const [dice, setDice] = React.useState(generateAllNewDice())
  function generateAllNewDice() {
      return new Array(10)
          .fill(0)
        .map(() => ({
          value: Math.ceil(Math.random() * 6),
          isHeld: true,
          id: nanoid()
        }))
  }

  function hold(id) {
    setDice(prevDice =>
      prevDice.map(preDice =>
        preDice.id === id
          ? { ...preDice, isHeld: !preDice.isHeld }
          : preDice
      )
    )
  }

  const diceElements = dice.map(dieObj =>
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => {hold(dieObj.id)}}
    />)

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
