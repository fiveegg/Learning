

export default function Pad(props) {
  return (
    <button
      style={{ background: props.color }}
      className = {props.on ? "on" : ""}
    ></button>
  )
}
