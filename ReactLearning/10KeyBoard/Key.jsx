import React from "react"

const letters = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const symbols = ['1234567890', '-/:;()$&@', '.,?!\'“”']
export default function Key() {

  const [mode, setMode] = React.useState(letters)

  const rowElement = mode.map((row, index) => (
    <div className="row letters" key={row}>
      {index === 2 && (
        <button aria-label="Shift">⇧</button>
        )}
      {row.split("").map(letter => (
        <button key={letter}>{letter}</button>
      ))}
      {index === 2 && (
        <button aria-label="Backspace">⌫</button>
      )}
    </div>
  ))

  function changeToNumber() {
     setMode(mode === letters ? symbols : letters)
  }

  return (
    <div className="rows">
      {rowElement}
      <div className="row controls">
        <button onClick={changeToNumber}>
          {mode === letters ? "123" : "ABC"}
        </button>
          <button className="space"></button>
          <button className="return" aria-label="换行">
            <svg
              width="35"
              height="35"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 5v8a1 1 0 0 1-1 1H4m5-5-5 5 5 5M14 5h6" />
            </svg>
          </button>
        </div>
    </div>
  )
}
