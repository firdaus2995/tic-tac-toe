# 🎮 Tic-Tac-Toe Game

A modern, responsive Tic-Tac-Toe game built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui** components.

![Tic-Tac-Toe Game](https://img.shields.io/badge/Game-Tic--Tac--Toe-blue?style=for-the-badge&logo=gamepad)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🌟 Features

- **🎯 Classic Gameplay** - Traditional 3x3 Tic-Tac-Toe rules
- **🏆 Score Tracking** - Keep track of wins, losses, and draws
- **📊 Game History** - View recent game results
- **🎨 Modern UI** - Beautiful interface with shadcn/ui components
- **📱 Responsive Design** - Works perfectly on desktop and mobile
- **⚡ Fast Performance** - Built with Next.js for optimal speed
- **🔒 Type Safety** - Full TypeScript implementation
- **♿ Accessible** - WCAG compliant with proper ARIA labels

## 🚀 Demo

[**🎮 Play Live Demo**](https://tic-tac-toe-lilac-eta.vercel.app/)

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+
- npm/yarn/pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/firdaus2995/tic-tac-toe.git
   cd tic-tac-toe
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up shadcn/ui (if not already configured)**

   ```bash
   npx shadcn-ui@latest init
   ```

4. **Install required components**

   ```bash
   npx shadcn-ui@latest add button card badge separator
   ```

5. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
tic-tac-toe-game/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx          # Main game component
│   ├── components/
│   │   └── ui/               # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       └── separator.tsx
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/
│   └── screenshots/          # Game screenshots
├── components.json           # shadcn/ui config
├── tailwind.config.js        # Tailwind configuration
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── README.md               # This file
```

## 🎮 How to Play

1. **Start the Game** - The game begins with Player X's turn
2. **Make a Move** - Click on any empty square to place your mark (X or O)
3. **Win Condition** - Get three of your marks in a row (horizontal, vertical, or diagonal)
4. **Draw** - If all squares are filled with no winner, it's a draw
5. **New Game** - Click "New Game" to play again
6. **Reset All** - Click "Reset All" to clear scores and history

## 🏗️ Game Logic

### Core Functions

- **`checkWinner()`** - Evaluates win conditions using predefined combinations
- **`handleClick()`** - Processes player moves and updates game state
- **`resetGame()`** - Resets board for a new game while keeping scores
- **`resetAll()`** - Completely resets the game including scores and history

### State Management

- **Board State** - 9-element array representing the game grid
- **Turn Management** - Boolean flag to track current player
- **Win Detection** - Real-time evaluation after each move
- **Score Tracking** - Persistent score counting across games

## 🎨 Customization

### Colors & Themes

Modify the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors
    }
  }
}
```

### Game Board Size

Change board dimensions in the component:

```typescript
// Current: 3x3 grid
const BOARD_SIZE = 9;

// For 4x4 grid:
const BOARD_SIZE = 16;
```

### Winning Combinations

Modify winning patterns in the `winningCombinations` array:

```typescript
const winningCombinations = [
  // Add your custom winning patterns
];
```

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy with default settings

### Deploy to Netlify

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `out` folder to [netlify.com](https://netlify.com)
   - Or connect your GitHub repository

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Maintain component structure with shadcn/ui
- Write meaningful commit messages
- Test your changes before submitting

## 🐛 Bug Reports & Feature Requests

Found a bug or have a feature idea? Please open an issue:

- [🐛 Report Bug](https://github.com/firdaus2995/tic-tac-toe/issues/new?template=bug_report.md)
- [✨ Request Feature](https://github.com/firdaus2995/tic-tac-toe/issues/new?template=feature_request.md)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - For the beautiful UI components
- [Lucide](https://lucide.dev/) - For the amazing icons
- [Tailwind CSS](https://tailwindcss.com/) - For the utility-first CSS framework
- [Next.js](https://nextjs.org/) - For the React framework
- [Vercel](https://vercel.com/) - For hosting and deployment

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/firdaus2995/tic-tac-toe?style=social)
![GitHub forks](https://img.shields.io/github/forks/firdaus2995/tic-tac-toe?style=social)
![GitHub issues](https://img.shields.io/github/issues/firdaus2995/tic-tac-toe)
![GitHub license](https://img.shields.io/github/license/firdaus2995/tic-tac-toe)

---

**Made with ❤️ by [Your Name](https://github.com/firdaus2995)**

⭐ **Don't forget to give this project a star if you found it helpful!** ⭐
