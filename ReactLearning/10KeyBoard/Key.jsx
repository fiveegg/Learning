

export default function Key() {
  const letters = [
      'qwertyuiop',
      'asdfghjkl',
      'zxcvbnm'
  ]

  const rowElement = letters.map((row, index) => (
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

  return (
    <div className="rows">
      {rowElement}
      <div className="row controls">
          <button>123</button>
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
