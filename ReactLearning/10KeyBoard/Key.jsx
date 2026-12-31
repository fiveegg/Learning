

export default function Key() {
  const letters = [
      'qwertyuiop',
      'asdfghjkl',
      'zxcvbnm'
  ]

  const rowElement = letters.map((row, index) => (
    <div className="row" key={row}>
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
    </div>
  )
}
