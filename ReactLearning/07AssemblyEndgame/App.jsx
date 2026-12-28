import React from "react"
import Header from "./components/Header.jsx"
import {languages} from "./languages.js"


export default function Hangman() {
  const languageElements = languages.map(language => {
    const style = {
      background: language.backgroundColor,
      color: language.color
    }
    return (
      <soan className="chip" style={style}>{language.name}</soan>
    )
  })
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
    </main>
  )
}
