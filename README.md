# 🐍 Healthy Snake: Balanced Diet & Activity

Welcome to **Healthy Snake**, an interactive educational web application designed to help users understand the balance between calorie intake (diet) and energy expenditure (activity) in a fun and engaging way!

Live Demo: _Deploy on Vercel to get your URL!_

---

## 🌟 Key Features

### 1. 🎮 Interactive Snake Game
* **Calorie-Based Snake Color**: The snake's color changes dynamically depending on the calories consumed.
* **Dietary Mechanics**:
  * **Healthy Foods (🍎, 🥗)**: Collect these to add minor, nutritious calories.
  * **Unhealthy Foods (🍔, 🍕)**: Avoid these to prevent calorie spikes and health status warnings.
  * **Activities (🚶, 🏃)**: Collect active icons to "burn" calories and reduce the snake's size/calorie level.
* **Status Monitoring**: Tracks real-time calorie count and gives instant status feedback (e.g., *Balanced*, *Under-nourished*, or *Over-nourished*).

### 2. 📝 Daily Food Log
* **Log Food Items**: Easily log your meals, including food name, calorie count, and food category.
* **Visual Calorie Progress**: A beautiful progress bar shows your cumulative daily calories against a target daily goal of `2000` kcal.
* **Categorized Entries**: Sort and record meals across categories like Fruits & Vegetables, Proteins, Grains, Dairy, Snacks, and Beverages.

### 3. 💡 Daily Health Tips
* Interactive health tips card to give quick advice on hydration, nutrition, and daily habits.

---

## 🛠️ Tech Stack

* **Frontend Structure**: HTML5 (semantic elements)
* **Styling**: Vanilla CSS3 (custom layouts, responsive grid, dynamic UI states)
* **Logic**: Vanilla JavaScript (ES6+, DOM manipulation, game loop canvas logic)
* **Deployment & Hosting**: Configured for Vercel

---

## 🚀 How to Run Locally

Since this is a client-side static application, you don't need any complex backend installations!

### Option A: Open directly in browser
1. Clone or download this project folder.
2. Double-click the `index.html` file to open it in any browser.

### Option B: Local Development Server (Recommended)
If you have Node.js installed, you can run a local server:
1. Open your terminal in the project directory.
2. Start a simple static server (e.g., using `npx serve`):
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` in your web browser.

---

## ☁️ Deployment on Vercel

The project is fully pre-configured for Vercel with a `vercel.json` file to support clean URLs (e.g., `/game` instead of `/game.html`).

To deploy, simply link your GitHub repository to [Vercel](https://vercel.com) or use the Vercel CLI:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to staging
vercel

# Deploy to production
vercel --prod
```

---

## 📁 File Structure

```text
├── index.html          # Homepage with app overview and health tips
├── game.html           # Main canvas-based Healthy Snake game
├── food-log.html       # Daily food logging interface
├── style.css           # Global stylesheet containing design theme and layouts
├── app.js              # Application core logic, including game loop and state management
├── vercel.json         # Vercel configuration for clean routes
└── README.md           # Documentation
```

---

## 📜 License

Created with ❤️ for promoting a healthy, balanced lifestyle. Feel free to use, modify, and distribute!
