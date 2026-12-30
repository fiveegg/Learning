import React from "react"

export default function Question() {
  // State value
  const [questions, setQuestions] = React.useState([])
  const [isChecked, setIsChecked] = React.useState(false)

  // Derived value
  const score = questions.filter(question =>
      question.selectedAnswer === question.correct_answer
  ).length
  const allAnswered = questions.length > 0 &&
    questions.every(question => question.selectedAnswer !== null)

  React.useEffect(() => {
    if (isChecked) return
    fetch("https://opentdb.com/api.php?amount=5&encode=url3986")
      .then(res => res.json())
      .then(data => {
        const newQuestion = data.results.map((question, index) => {
          const correctAnswer = decodeURIComponent(question.correct_answer)

          const answers = [
            correctAnswer,
            ...question.incorrect_answers.map(decodeURIComponent)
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
            question: decodeURIComponent(question.question),
            correct_answer: correctAnswer,
            answers: answers,
            selectedAnswer: null
          }
        })
        setQuestions(newQuestion)
      })
  }, [isChecked])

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
    const isSelected = question.selectedAnswer === answer
    const isCorrect = question.correct_answer === answer
    let className = ""
    if (isChecked) {
      if (isCorrect) {
          className = "correct"
      } else if (isSelected) {
          className = "incorrect"
      }
    }
    return (
      <button
        key={answer}
        onClick={() => selectAnswer(question.id, answer)}
        aria-pressed={question.selectedAnswer === answer}
        className={className}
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
      <footer>
        {isChecked && <p>You scored {score}/{questions.length} correct answer</p>}
        <button
          onClick={() => setIsChecked(prev => !prev)}
          disabled={!allAnswered}
        >
          {isChecked ? "Play again" : "Check Answer"}
        </button>
      </footer>
    </main>
  )

}
