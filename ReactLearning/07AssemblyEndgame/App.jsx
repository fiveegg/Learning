import React from "react"
import Header from "./components/Header.jsx"
import { languages } from "./languages.js"
import clsx from "clsx"
import { getFarewellText, getRandomWord } from "./utils.js"
import Confetti from "react-confetti"

const winEffect = {
    numberOfPieces: 1000
}

const lossEffect = {
    numberOfPieces: 360,
    tweenDuration: 8000,
    initialVelocityX: 0.8,
    initialVelocityY: { min: 2, max: 5 },
    drawShape: drawSkull
}

function drawSkull(ctx) {
    ctx.resetTransform()

    ctx.font = "26px sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    ctx.shadowColor = "rgba(0, 0, 0, 0.6)"
    ctx.shadowOffsetY = 2

    ctx.fillText("💀", this.x, this.y)
}

function FarewellMessage({ language }) {
    const [message] = React.useState(
        () => getFarewellText(language)
    )
    return <p className="farewell-message">{message}</p>
}

export default function Hangman() {
  // State values
  const [currentWord, setCurrentWord] = React.useState(getRandomWord)
  const [guessedLetters, setGuessedLetters] = React.useState([])
  const [timeLeft, setTimeLeft] = React.useState(60)
  const [hasStarted, setHasStarted] = React.useState(false)

  //Derived values
  const maxWrongGuesses = languages.length - 1
  const wrongGuessesCount = guessedLetters.filter(
    letter => !currentWord.includes(letter)
  ).length
  const numGuessesLeft = maxWrongGuesses - wrongGuessesCount
  const isGameWon =
    currentWord.split("").every(letter => guessedLetters.includes(letter))
  const isTimeUp = timeLeft <= 0
  const isGameLost = numGuessesLeft <= 0 || isTimeUp
  const isGameOver = isGameWon || isGameLost
  const isPlaying = hasStarted && !isGameOver
  const lastGuessedLetter = guessedLetters.at(-1)
  const isLastGuessLetterWrong =
    lastGuessedLetter !== undefined &&
    !currentWord.includes(lastGuessedLetter)

  React.useEffect(() => {
      if (!isPlaying) return

      const timerId = setInterval(() => {
          setTimeLeft(prevTime => prevTime - 1)
      }, 1000)

      return () => clearInterval(timerId)
  }, [isPlaying])

  // Static values
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function addGuessedLetter(letter) {
    setGuessedLetters(prevLetters =>
      prevLetters.includes(letter) ?
      prevLetters :
      [...prevLetters, letter]
    )
  }

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewellMessage: !isGameOver && isLastGuessLetterWrong
  })

  const languageElements = languages.map((language, index) => {
    const isLanguageLost = index < wrongGuessesCount
    const style = {
      background: language.backgroundColor,
      color: language.color
    }
    const className = clsx("chip", isLanguageLost && "lost")
    return (
      <span
        key={language.name}
        className= {className}
        style={style}>
        {language.name}
      </span>
    )
  })

  const letterElement = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter)
    const letterClassName = clsx(
        isGameLost && !guessedLetters.includes(letter) && "missed-letter"
    )
    return (
      <span key={index} className={letterClassName}>
        {shouldRevealLetter ? letter.toUpperCase() : ""}
      </span>
    )
  })

  const keyboardElements = alphabet.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isInWord = currentWord.includes(letter)
    const className = clsx("letter", {
      wrong: isGuessed && !isInWord,
      correct: isGuessed && isInWord
    })

    return (
      <button
        className={className}
        key={letter}
        onClick={() => addGuessedLetter(letter)}
        disabled={!isPlaying}
        aria-disabled={guessedLetters.includes(letter)}
        aria-label={`Letter ${letter}`}
      >
        {letter.toUpperCase()}
      </button>
    )
  }
  )

  function renderGameStatus() {
    if (!isGameOver && isLastGuessLetterWrong) {
      const lostLanguage = languages[wrongGuessesCount - 1].name
      return (
        <FarewellMessage
            key={lostLanguage}
            language={lostLanguage}
        />
      )
    } else if (isGameWon) {
        return (
            <>
                <h2>You win!</h2>
                <p>Well done! 🎉</p>
            </>
        )
    } else if (isGameLost){
        return (
            <>
                <h2>Game over!</h2>
                <p>You lose! Better start learning Assembly 😭</p>
            </>
        )
    } else {
      return null
    }

  }

  function newGame() {
    setCurrentWord(getRandomWord())
    setGuessedLetters([])
    setTimeLeft(60)
    setHasStarted(false)
  }

  return (
    <main>
      {
        isGameOver &&
          <Confetti
              recycle={false}
              {...(isGameLost ? lossEffect : winEffect)}
          />
      }
      <Header />
      <section
        className={gameStatusClass}
        aria-live="polite"
        role="status"
      >
        {renderGameStatus()}
      </section>
      <section className="language-chips">
        {languageElements}
      </section>
      <section className="game-stat">
        <p>Remaining guesses: {numGuessesLeft}</p>
        <p>Time left: {timeLeft}s</p>
      </section>
      <section className="word">
        {letterElement}
      </section>

      <section
        className="sr-only"
        aria-live="polite"
        role="status"
      >
        <p>
            {currentWord.includes(lastGuessedLetter) ?
                `Correct! The letter ${lastGuessedLetter} is in the word.` :
                `Sorry, the letter ${lastGuessedLetter} is not in the word.`
            }
            You have {numGuessesLeft} attempts left.
        </p>
        <p>Current word: {currentWord.split("").map(letter =>
        guessedLetters.includes(letter) ? letter + "." : "blank.")
          .join(" ")}
        </p>

      </section>

      <section className="keyboard">
        {keyboardElements}
      </section>
      {!isPlaying && (
        <button
          className="new-game"
          onClick={isGameOver ? newGame : ()=> setHasStarted(true)}
        >
          {isGameOver ? "New Game!" : "Start Game!"}
        </button>
      )}
    </main>
  )
}
