import React from "react"

export default function Pad(props) {
  const [padState, setPadState] = React.useState(props.on)
  function togglePadstate() {
    setPadState(prev => !prev)
  }
  return (
    <button
      style={{ background: props.color }}
      className={props.on ? "on" : ""}
      onClick={togglePadstate}
    ></button>
  )
}
