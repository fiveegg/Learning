# Assembly Endgame

## State modeling in React

Clicking **Start Game!** should start the 60-second countdown, enable the letter keys, and hide the button. What does [`App.jsx`](./App.jsx) need to remember to make all three happen together?

### 1. Identify the phases of a round

- **Ready** — The player can read the rules and click **Start Game!**.
- **Playing** — The player guesses letters while the countdown runs.
- **Game over** — The player has guessed the word, reached the limit for incorrect guesses, or run out of time. Clicking **New Game!** returns the game to **Ready**.

### 2. List what the UI should do in each phase

| Phase | Countdown | Keyboard | Button | Button label |
| Ready | Stopped at 60s | Disabled | Visible | Start Game! |
| Playing | Running | Enabled | Hidden | — |
| Game over | Stopped | Disabled | Visible | New Game! |

Look for behaviors that always change together. The **Playing** row is the only one with a running countdown, an enabled keyboard, and a hidden button. **All three behaviors share one condition** we can call `isPlaying`.

### 3. Check which phases the existing data can distinguish

The game already calculates `isGameOver` from the win and loss conditions.

```jsx
const isGameOver = isGameWon || isGameLost
```

| Phase | `isGameOver` |
| --- | --- |
| Ready | `false` |
| Playing | `false` |
| Game over | `true` |

**Ready** and **Playing** both give us `false`. Could we use the remaining time or the guessed letters to tell them apart?

Compare the moments just before and just after the player clicks **Start Game!**. In both cases, the clock reads `60s` and `guessedLetters` is empty. The keyboard, however, changes from disabled to enabled. The fact we need to remember is **whether the player has started this round**.

### 4. Store `hasStarted` and derive `isPlaying`

```jsx
const [hasStarted, setHasStarted] = React.useState(false)
```

Clicking **Start Game!** calls `setHasStarted(true)`. The value stays `true` even when the round ends. Clicking **New Game!** calls `newGame()`, which picks a word, clears the guesses, resets the clock to 60 seconds, and calls `setHasStarted(false)`.

| Phase | `hasStarted` | `isGameOver` | `isPlaying` |
| --- | --- | --- | --- |
| Ready | `false` | `false` | `false` |
| Playing | `true` | `false` | `true` |
| Game over | `true` | `true` | `false` |

The **Playing** row gives us the rule directly. It is the only row where `hasStarted` is `true` and `isGameOver` is `false`. We can calculate `isPlaying` on every render, right after `isGameOver`.

```jsx
const isPlaying = hasStarted && !isGameOver
```

### 5. Apply the rule to all three behaviors

- **Countdown** — The effect depends on `[isPlaying]`. It starts an interval when play begins and clears it when play ends.
- **Keyboard** — Each letter key uses `disabled={!isPlaying}`, so the player can guess only during play.
- **Button** — `!isPlaying` controls visibility. When the button is visible, `isGameOver` selects both its label and its action.

The same approach works for other features. List the behaviors, find the conditions they share, and compare phases that look identical in the existing data. Store the facts that distinguish those phases and derive the rest on each render.
