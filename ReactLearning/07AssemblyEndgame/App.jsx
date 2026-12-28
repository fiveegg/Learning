import React from "react"
import Header from "./components/Header.jsx"
import {languages} from "./languages.js"


export default function Hangman() {
  const [currentWord, setCurrentWord] = React.useState("react")

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const languageElements = languages.map(language => {
    const style = {
      background: language.backgroundColor,
      color: language.color
    }
    return (
      <span className="chip" style={style}>{language.name}</span>
    )
  })

  const letterElement = currentWord.split("").map((letter, index) => (
    <span key={index}>{letter.toUpperCase()}</span>
  ))

  const keyboardElements = alphabet.split("").map(letter => (
    <button key={letter}>{letter.toUpperCase()}</button>
  ))

  return (
    <main>
      <Header />
      <section className="game-status">
        <h2>You win!</h2>
        <p>Well done! 🎉</p>
      </section>
      <section className="language-chips">
        {languageElements}
      </section>
      <section className="word">
        {letterElement}
      </section>
      <section className="keyboard">
        {keyboardElements}
      </section>
      <button className="new-game">New Game!</button>
    </main>
  )
}
