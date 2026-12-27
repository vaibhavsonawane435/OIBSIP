# Calculator

Digit Studio is a responsive browser calculator built with HTML, CSS Grid and vanilla JavaScript. It supports addition, subtraction, multiplication, division, decimals, chained expressions and standard operator precedence.

[Screen walkthrough](./demo.mp4)

## Run

From the repository root run `node serve.js`, then open [the calculator](http://localhost:8080/WebDev-L2-Calculator/). You can also open `index.html` directly.

## Try it

- Enter `5 + 3 × 2 =` to get 11.
- Use C to reset and backspace to remove the last digit.
- Divide by zero to see a recoverable error.
- Use number and operator keys, Enter, Backspace and Escape on your keyboard.

All buttons use event listeners. The arithmetic logic evaluates operators explicitly without `eval()`.
