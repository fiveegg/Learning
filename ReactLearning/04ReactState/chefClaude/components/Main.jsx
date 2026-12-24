import React from "react"
import IngredientsList from "./IngredientsList"
import ClaudeRecipe from "./ClaudeRecipe"
import { getRecipeFromOpenRouter } from "../ai.js"

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState(false)
    const [isGenerating, setIsGenerating] = React.useState(false)
    const [recipeError, setRecipeError] = React.useState("")
    const recipeSection = React.useRef(null)

    React.useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            // recipeSection.current.scrollIntoView({behavior: "smooth"})
            const yCoord = recipeSection.current.getBoundingClientRect().top + window.scrollY
            window.scroll({
                top: yCoord,
                behavior: "smooth"
            })
        }
    }, [recipe])

    async function getRecipe() {
        setIsGenerating(true)
        setRecipeError("")

        try {
            const ingredientNames = ingredients.map(({ name }) => name)
            const recipeResult = await getRecipeFromOpenRouter(ingredientNames)
            setRecipe(recipeResult)
        } catch (error) {
            console.error("Recipe generation failed", error)
            setRecipeError("We couldn't generate a recipe. Please try again.")
        } finally {
            setIsGenerating(false)
        }
    }

    function addIngredient(formData) {
        const newIngredient = {
            id: crypto.randomUUID(),
            name: formData.get("ingredient"),
        }
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    function removeIngredient(id) {
        setIngredients(prevIngredients =>
            prevIngredients.filter(ingredient => ingredient.id !== id)
        )
    }
    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 &&
                <IngredientsList
                    ref={recipeSection}
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                    isGenerating={isGenerating}
                    onRemoveIngredient={removeIngredient}
                />
            }

            <div role="status" className="recipe-status">
                {isGenerating && "Creating a recipe from your ingredients…"}
                {recipeError && <span className="recipe-error">{recipeError}</span>}
            </div>
            {recipe && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
}
