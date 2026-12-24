export default function IngredientsList(props) {
    const ingredientsListItems = props.ingredients.map(({ id, name }) => (
      <li key={id}>
        <span>{name}</span>
        <button
          className="remove-ingredient-button"
          type="button"
          aria-label={`Remove ${name}`}
          onClick={() => props.onRemoveIngredient(id)}
        >
          Remove
        </button>
      </li>
    ))
    return (
        <section>
            <h2>Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            {props.ingredients.length > 3 && <div className="get-recipe-container">
                <div ref={props.ref}>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <button type="button" onClick={props.getRecipe} disabled={props.isGenerating}>
                    {props.isGenerating ? "Generating…" : "Get a recipe"}
                </button>
            </div>}
        </section>
    )
}
