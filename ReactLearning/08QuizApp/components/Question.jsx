import React from "react"

export default function Question() {
  const [questions, setQuestions] = React.useState([])

  React.useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5")
      .then(res => res.json())
      .then(data => setQuestions(data.results))
  }, [])

  const questionElements = questions.map(question => {
    const answers = [
      question.correct_answer,
      ...question.incorrect_answers
    ]

    const answerElements = answers.map(answer => {
      return <button key={answer}>{answer}</button>
    })

    return (
      <div>
        <p>{question.question}</p>
        {answerElements}
      </div>
    )
    // 获取题目内容
    // 合并正确答案和错误答案
    // 打乱答案顺序
    // 返回每道题对应的 JSX
  })

  return (
    <main>
      {questionElements}
      <button>Check Answer</button>
    </main>
  )

}
