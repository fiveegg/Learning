import Start from "./components/Start.jsx"
import Question from "./components/Question.jsx"
import React from "react"

export default function App() {
  const [hasStarted, setHasStarted] = React.useState(false)

  function startQuiz() {
    setHasStarted(true)
  }

  return (
    hasStarted ? <Question /> : <Start click={startQuiz} />
  )
}
