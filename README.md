# 🔥 Coding Streak Tracker

Track the coding problems you solve every day and keep your streak alive — built using the **Vibe Coding** one-feature-a-day method.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)

---

## 🎯 Overview

A simple coding streak tracker that lets you log the problems you solve each day, view your running streak, and see all logged problems with their difficulty. Inspired by Project #2 from the Vibe Coding Guide by [@codingdil](https://instagram.com/codingdil).

---

## 🚀 Features (Day 1 Complete)

| # | Feature | Status | Description |
|---|---------|--------|-------------|
| 1 | **Log Problem** | ✅ Complete | Add problem name, optional link, and difficulty (Easy/Medium/Hard) |
| 2 | **Streak Counter** | ✅ Complete | Calculates consecutive days with at least one problem logged |
| 3 | **Problem List** | ✅ Complete | View all logged problems sorted newest first |
| 4 | **Data Persistence** | ✅ Complete | Saved in browser localStorage — survives page refresh |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 | CSS3 | Vanilla JavaScript (ES6)
Storage:   Browser localStorage
Deployment: GitHub Pages
Methodology: Vibe Coding — One Feature a Day
```

---

## 📁 Project Structure

```
coding-streak-tracker/
├── index.html      # Semantic HTML5 structure
├── style.css       # Modular CSS
├── script.js       # Problem logging, streak calculation, localStorage
└── README.md       # Project documentation
```

---

## 🏃‍♂️ Quick Start

### Run Locally

```bash
# Clone the repository
git clone https://github.com/student-SouravPatra/coding-streak-tracker.git

# Navigate to project folder
cd coding-streak-tracker

# Open in browser
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

Or simply double-click `index.html` — no build step, no dependencies, no server required.

### Live Demo

🌐 **https://student-souravpatra.github.io/coding-streak-tracker/**

---

## 📋 How to Use

1. Open `index.html` in your browser
2. Type a problem name (e.g., "Two Sum")
3. Optionally paste a problem link (LeetCode, GeeksforGeeks, etc.)
4. Select difficulty: Easy, Medium, or Hard
5. Click **Log Problem**
6. Watch your streak counter update automatically

---

## 🧠 Streak Logic

The streak counts **consecutive calendar days** with at least one problem logged:
- Log a problem today → streak = 1
- Log again tomorrow → streak = 2
- Skip a day → streak resets to 0

Data is stored per-browser in `localStorage`.

---

## 🧪 Testing Checklist

- [ ] Add a problem → appears in list
- [ ] Add multiple problems → all show, sorted newest first
- [ ] Refresh page → data still there (localStorage)
- [ ] Leave name empty → validation error
- [ ] Select different difficulties → color-coded badges show correctly
- [ ] Skip a day → streak resets

---

## 👨‍💻 Author

**Sourav Patra**  
Aspiring Top 1% Developer | Coder | Builder

- 🌐 GitHub: [@student-SouravPatra](https://github.com/student-SouravPatra)
- 📱 Instagram: [@codingdil](https://instagram.com/codingdil)

---

## 📄 License

MIT License

---

> *"Pick one idea and build day 1 today."* — @codingdil

**Built with ❤️ using Vibe Coding | Deployed on GitHub Pages**