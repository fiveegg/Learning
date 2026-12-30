import Die from './Die.jsx'
import React from 'react'
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {

  //State values
  const refButton = React.useRef(null)
  const [dice, setDice] = React.useState(() => generateAllNewDice())
  const [timeLeft, setTimeLeft] = React.useState(null)

  //Derived values
  const isTimeUp = timeLeft === 0
  const isGameWon =
      dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)
  const isGameLost = isTimeUp && !isGameWon
  const isGameOver = isGameLost || isGameWon
  const isPlaying = timeLeft !== null && !isGameOver

  React.useEffect(() => {
    if (!isPlaying) return
    const timerId = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1)
    }, 1000)

    return () => clearInterval(timerId)
  }, [isPlaying])

  React.useEffect(() => {
    if (isGameOver) {
      refButton.current.focus()
    }
  }, [isGameOver])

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
      hold={() => { hold(dieObj.id) }}
      isPlaying={isPlaying}
    />)

  function rollDice() {
    if (!isGameOver) {

      if (timeLeft === null) {
        setTimeLeft(30)
        return
      }
      setDice(dice.map(
        dic =>
          dic.isHeld
            ? dic
            : {...dic, value: Math.ceil(Math.random() * 6)}
      ))
    } else {

      setDice(generateAllNewDice())
      setTimeLeft(null)
    }
  }
  return (
    <main>
      {isGameOver && (
          <Confetti
              colors={isGameLost ? ["#64748B", "#94A3B8", "#CBD5E1"] : undefined}
          />
      )}

      <div aria-live="polite" className="sr-only">
          {isGameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <p>Reamin time: {timeLeft ?? 30}</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button ref={refButton} className="rollDice" onClick={rollDice}>
        {isGameOver ? "New Game" : isPlaying ? "Roll" : "Start"}
      </button>
    </main>
  )
}
