import { fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import ThemeToggle from "../ThemeToggle"
import { ThemeProvider } from "../../contexts/ThemeContext"

describe("ThemeToggle Component", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("throws an error when ThemeContext is not provided", () => {
    jest.spyOn(console, "error").mockImplementation(() => {}) // Suppress error output
    // Render ThemeToggle without ThemeProvider
    expect(() => render(<ThemeToggle />)).toThrow(
      "useContext must be used within a ThemeProvider"
    )
    ;(console.error as jest.Mock).mockRestore()
  })

  it("groups the theme buttons so only one is checked", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    )

    const dark = screen.getByTestId("Dark")
    const light = screen.getByTestId("Light")
    expect(dark).toHaveAttribute("name", "theme")
    expect(light).toHaveAttribute("name", "theme")
    expect(light).toBeChecked()

    fireEvent.click(dark)

    expect(dark).toBeChecked()
    expect(light).not.toBeChecked()
    expect(localStorage.getItem("isDark")).toBe("true")
  })
})
