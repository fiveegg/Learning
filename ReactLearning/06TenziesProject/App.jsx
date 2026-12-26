import Die from './Die.jsx'
import React from 'react'
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {
  const [dice, setDice] = React.useState(() => generateAllNewDice())
  const refButton = React.useRef(null)
  const [timeLeft, setTimeleft] = React.useState(30)

  const gameWon =
      dice.every(die => die.isHeld) &&
      dice.every(die => die.value === dice[0].value)

  const gameOver = gameWon ||timeLeft === 0
  React.useEffect(() => {
    if (gameWon) {
      refButton.current.focus()
    }
  }, [gameWon])

  function generateAllNewDice() {
      return new Array(10)
          .fill(0)
        .map(() => ({
          value: Math.ceil(Math.random() * 6),
          isHeld: false,
          id: nanoid()
        }))
  }

  function hold(id) {
    setDice(dice.map(preDice =>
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
    if (!gameWon) {
      setDice(dice.map(
        dic =>
          dic.isHeld
            ? dic
            : {...dic, value: Math.ceil(Math.random() * 6)}
      ))
    } else {
      setDice(generateAllNewDice())
    }
  }
  return (
    <main>
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
          {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button ref={refButton} className="rollDice" onClick={rollDice}>
        {gameOver ? "New Game" : "Roll"}
      </button>
    </main>
  )
}
