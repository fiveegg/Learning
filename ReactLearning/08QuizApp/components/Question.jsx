import React from "react"

export default function Question() {
  const [questions, setQuestions] = React.useState([])

  React.useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5")
      .then(res => res.json())
      .then(data => {
        const newQuestion = data.results.map(question => {
          const answers = [
            question.correct_answer,
            ...question.incorrect_answers
          ]

          for (let i = answers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))

            const temp = answers[i]
            answers[i] = answers[j]
            answers[j] = temp
          }

          return {
            ...question,
            answers: answers
          }
        })
        setQuestions(newQuestion)
      })
  }, [])

  const questionElements = questions.map(question => {

    const answerElements = question.answers.map(answer => {
      return <button key={answer}>{answer}</button>
    })

    return (
      <div key={question.question} className="choiceQuestion">
        <p className="question">{question.question}</p>
        <div className="answers">
          {answerElements}
        </div>
      </div>
    )
  })

  return (
    <main>
      {questionElements}
      <button>Check Answer</button>
    </main>
  )

}
