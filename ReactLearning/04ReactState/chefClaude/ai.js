const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

export async function getRecipeFromOpenRouter(ingredientsArr) {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY
    if (!apiKey) {
        throw new Error("Missing local environment variable: VITE_OPENROUTER_API_KEY")
    }

    const ingredients = ingredientsArr.join(", ")
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: "openrouter/free",
            max_tokens: 1024,
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredients}. Please give me a recipe you'd recommend I make!` },
            ],
        }),
    })

    if (!response.ok) {
        throw new Error(`OpenRouter request failed (HTTP ${response.status})`)
    }

    const data = await response.json()
    if (data.error) {
        throw new Error("OpenRouter could not generate a recipe")
    }
    const recipe = data.choices?.[0]?.message?.content
    if (typeof recipe !== "string" || !recipe.trim()) {
        throw new Error("OpenRouter returned an empty recipe")
    }

    return recipe
}
