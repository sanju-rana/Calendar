# 📅 Interactive Wall Calendar

A visually striking, fully responsive interactive wall calendar built with React and Vite. This project recreates the tactile feel and aesthetic of a physical spiral-bound wall calendar through modern web design, incorporating smooth animations, geometric typography overlays, and polished CSS styling.

![Project Status](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-19.0+-blue)
![Vite](https://img.shields.io/badge/Vite-8.0+-purple)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0+-ff69b4)

## ✨ Key Features

- **Realistic Physical Design**: Implements a portrait-oriented layout featuring a realistic metallic spiral binding effect that mimics a real wall calendar.
- **Dynamic Hero Overlay**: Geometric vector styling and beautiful typography overlay for the month/year header.
- **Interactive Calendar Grid**: A fully custom functional calendar layout built from scratch.
- **Notes Panel**: A dedicated, ruled-paper style section for tasks, reminders, and daily notes to enhance structural realism.
- **Fluid Micro-animations**: Powered by `framer-motion` for buttery smooth transitions, hover states, and interactive feedback.
- **Responsive & Modern UI**: Built with pure vanilla CSS to maintain complete pixel-perfect control over the physical layout characteristics and ensure a premium look.

## 🛠️ Technology Stack

- **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (Custom properties, flexbox, grid, and pseudo-elements)

## 🚀 Quick Start

Follow these steps to get the project running on your local machine:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-github-repo-url>
   cd TakeUforward_Assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View in browser**:
   Open `http://localhost:5173` in your browser.

## 📂 Project Structure

```text
src/
├── components/
│   ├── CalendarGrid/     # The days/dates layout grid logic
│   ├── HeroImage/        # The geometric top header & imagery
│   ├── NotesPanel/       # Interactive ruled-paper notes area
│   └── WallCalendar/     # Main wrapper managing the layout & spiral binding
├── App.jsx               # Entry component
├── index.css             # Global dynamic theming & design tokens
└── main.jsx
```

## 🎨 Design Philosophy

This project aims for a highly polished, aesthetic feeling. By utilizing tailored CSS tokens, sleek drop-shadows, layered linear gradients, and precise spacing, it delivers a **premium UI experience**. The design emphasizes dynamic typography and visual depth that invites user interaction.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
