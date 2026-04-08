# Basketball Scoreboard

A simple and interactive basketball scoreboard web application for tracking scores between two teams in real-time.

![Basketball Scoreboard Preview](preview.png)

## Features

- 🏀 **Two Teams**: Track scores for HOME and GUEST teams
- ➕ **Point Increments**: Add 1, 2, or 3 points per button click
- 📱 **Responsive Design**: Clean, modern interface built with Vite
- ⚡ **Fast Performance**: Lightweight and quick to load

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Build Tool**: Vite
- **Fonts**: Google Fonts (Share Tech Mono)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Basketball-scoreboard
```

2. Install dependencies:
```bash
npm install
```

## Usage

To run the app on your local device:

```bash
npm run start
# or
npm run dev
```

Then open your browser and visit:
```
http://localhost:5173
```

Click the +1, +2, or +3 buttons for each team to update their score in real-time!

## How to Use

1. Open the application in your browser
2. Use the **+1**, **+2**, and **+3** buttons for each team to increment their score
3. Scores update in real-time as you click the buttons
4. Reset functionality can be added as needed

## Future Goals

Here are the first three improvements planned for the project:

- 🔄 **Reset Button** — Add a dedicated reset button so users can clear scores without refreshing the page.
- 💾 **Score Persistence** — Use browser `localStorage` to save the current scores so they stay the same after closing and reopening the app.
- ⏱️ **Game Timer** — Add a countdown timer for game periods, with start/pause/reset controls.

## Project Structure

```
Basketball-scoreboard/
├── index.html      # Main HTML structure
├── index.css       # Styling
├── index.js        # Scoreboard logic
├── package.json    # Project configuration
├── vite.config.js  # Vite configuration
└── fonts/          # Font assets
```

## Scripts

- `npm start` - Start development server
- `npm run dev` - Start development server (alias)
- `npm run build` - Build for production
- `npm run preview` - Preview production build


