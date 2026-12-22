import { test, expect, describe } from 'vitest'
import { render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import App from './App.jsx'

describe ("App", () => {

  test("updates the top text", async () => {
    // Arrange
    const user = userEvent.setup()
    render(<App />)
    const topTextbox = screen.getAllByRole('textbox')[0]

    // Act
    await user.clear(topTextbox)
    await user.type(topTextbox,  "A coder does not simply")

    // Assert
    expect(screen.getByText("A coder does not simply")).toBeInTheDocument()
  })

  test("updates the second text", async () => {
    const user = userEvent.setup()
    render(<App />)
    const secondTopTextbot = screen.getAllByRole('textbox')[1]

    await user.clear(secondTopTextbot)
    await user.type(secondTopTextbot, "Code without coffee")

    expect(screen.getByText("Code without coffee")).toBeInTheDocument()

  })
})
