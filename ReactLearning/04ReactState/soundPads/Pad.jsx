import React from "react"

export default function Pad(props) {
  const [padState, setPadState] = React.useState(props.on)

  return (
    <button
      style={{ background: props.color }}
      className={padState ? "on" : ""}
      onClick={props.toggle}
    ></button>
  )
}
