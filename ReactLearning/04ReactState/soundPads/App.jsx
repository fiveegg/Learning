import padsData from "./pads"
import React from "react"

export default function App(props) {
  const [pads, setPads] = React.useState(padsData)

  const style = {
    backgroundColor: props.darkMode ? "#222222" : "#cccccc"
  }
  const buttonElements = pads.map(pad => {
    return <button key = {pad.id} style={style}></button>
  })
    return (
        <main>
            <div className="pad-container">
                {buttonElements}
            </div>
        </main>
    )
}
