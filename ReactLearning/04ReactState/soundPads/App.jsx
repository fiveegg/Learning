import padsData from "./pads"
import React from "react"
import Pad from "./Pad.jsx"

export default function App(props) {
  const [pads, setPads] = React.useState(padsData)

  const buttonElements = pads.map(pad => (
    <Pad key={pad.id} color={pad.color} on={pad.on} toggle={toggle} id={pad.id} />
  ))

  function toggle(id) {
    setPads(prev => prev.map(pad =>
      pad.id === id ? { ...pad, on: !pad.on } : pad
    ))
  }
  return (
      <main>
          <div className="pad-container">
              {buttonElements}
          </div>
      </main>
  )
}
