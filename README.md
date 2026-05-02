# Tic Tac Toe Game

A simple Tic Tac Toe game built with HTML, CSS, and JavaScript.

## Technologies Used

- **HTML5** - Structure and layout
- **CSS3** - Styling (with Bootstrap for additional styling)
- **JavaScript (ES6)** - Game logic and interactivity

## Folder Structure

```
JavaScript Project/
├── index.html          # Main HTML file
├── java.js            # Game logic in JavaScript
├── style.css          # Custom styles
├── bootstrap.css      # Bootstrap framework styles
├── package.json       # Project dependencies
├── package-lock.json  # Locked dependencies
├── setup.md           # Setup instructions
└── .vscode/
    └── settings.json  # VS Code settings
```

## Game Logic

### Core Mechanics

1. **Turn-Based System**: Players alternate between "O" and "X" starting with "O"
2. **Win Patterns**: The game checks for 8 possible winning combinations:
   - Rows: [0,1,2], [3,4,5], [6,7,8]
   - Columns: [0,3,6], [1,4,7], [2,5,8]
   - Diagonals: [0,4,8], [2,4,6]

### Functions

- **Event Listeners**: Click handlers on each button to place "O" or "X"
- **checkWinner()**: Validates win patterns after each move
- **Reset Button**: Clears all cells and resets the game state
- **Draw Detection**: Checks if all 9 cells are filled without a winner

### Game Flow

1. Player clicks an empty cell
2. "O" or "X" is placed based on current turn
3. Turn switches to the other player
4. Winner is checked after each move
5. Alert displays winner or draw message
6. Reset button restores initial state

## How to Run

Open `index.html` in any modern web browser to start playing.
