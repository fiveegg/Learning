import Markdown from "react-markdown"

export default function ClaudeRecipe(props) {
  return (
    <>
      <article className="suggested-recipe-container">
          <Markdown>{props.recipe}</Markdown>
      </article>
    </>
    )
}
