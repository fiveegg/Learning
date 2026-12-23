import React from "react"

export default function Pad(props) {

  return (
    <button
      style={{ background: props.color }}
      className={props.on ? "on" : ""}
      onClick={() => props.toggle(props.id)}
    ></button>
  )
}
