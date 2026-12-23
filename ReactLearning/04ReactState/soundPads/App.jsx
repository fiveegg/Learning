import padsData from "./pads"
import React from "react"
import Pad from "./Pad.jsx"

export default function App(props) {
  const [pads, setPads] = React.useState(padsData)
  const buttonElements = pads.map(pad => {
    return <Pad key={pad.id} color={pad.color}/>
  })
    return (
        <main>
            <div className="pad-container">
                {buttonElements}
            </div>
        </main>
    )
}
