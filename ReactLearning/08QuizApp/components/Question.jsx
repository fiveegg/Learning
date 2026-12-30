import React from "react"

export default function Question() {
  const [questions, setQuestions] = React.useState([])

  React.useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5")
      .then(res => res.json())
      .then(data => {
        const newQuestion = data.results.map((question, index) => {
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
            id: index + 1,
            answers: answers,
            selectedAnswer: null
          }
        })
        setQuestions(newQuestion)
      })
  }, [])

  function selectAnswer(id, answer) {
    setQuestions(prevQuestions =>
      prevQuestions.map(prevQuestion =>
        prevQuestion.id === id ?
        { ...prevQuestion, selectedAnswer: answer } :
        prevQuestion
    ))
  }

  const questionElements = questions.map(question => {

    const answerElements = question.answers.map(answer => {
      return (
        <button
          key={answer}
          onClick={() => selectAnswer(question.id, answer)}
          aria-pressed={question.selectedAnswer === answer}
        >
          {answer}
        </button>)
    })

    return (
      <div key={question.id} className="choiceQuestion">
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
