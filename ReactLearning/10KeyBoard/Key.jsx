

export default function Key() {
  const letters = [
      'qwertyuiop',
      'asdfghjkl',
      'zxcvbnm'
  ]

  const rowElement = letters.map(row => (
    <div className="row" key={row}>
      {row.split("").map(letter => (
        <button key={letter}>{letter}</button>
      ))}
    </div>
  ))
  return (
    <div className="rows">
      {rowElement}
    </div>
  )
}
