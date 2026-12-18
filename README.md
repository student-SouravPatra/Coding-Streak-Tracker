# 🔥 Coding-Streak-Tracker

> **Top 1% Software | Most Advanced Features | Real-Life Usable | Accessible for Developers Worldwide**

A professional-grade coding streak tracker with **10 days of features**: problem logging, streak calculation, calendar heatmap, AI-powered insights, dark mode, CSV export, edit/delete, search, filtering, and full accessibility. Built using the **Vibe Coding** one-feature-a-day method.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-4CAF50?style=for-the-badge)](https://web.dev/progressive-web-apps/)
[![Accessibility](https://img.shields.io/badge/a11y-WCAG%202.1-blue?style=for-the-badge)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🎯 Overview

**Coding-Streak-Tracker** is a production-ready, world-class streak tracking application designed for developers worldwide. It helps you maintain coding consistency by logging daily problems, visualizing progress with GitHub-style heatmaps, and providing AI-powered weekly insights.

Whether you're preparing for interviews, practicing competitive programming, or building a daily coding habit, this tracker scales with you.

**Live Demo:** https://student-souravpatra.github.io/coding-streak-tracker/

---

## 🚀 Features (Days 1-10 Complete)

| Day | Feature | Status | Description |
|-----|---------|--------|-------------|
| 1 | **Problem Logging** | ✅ Complete | Add problems with name, link, and difficulty (Easy/Medium/Hard) |
| 2 | **Edit & Delete** | ✅ Complete | Full CRUD operations with confirmation dialogs |
| 3 | **Calendar Heatmap** | ✅ Complete | GitHub-style activity heatmap for the past 365 days |
| 4 | **AI Weekly Review** | ✅ Complete | AI-powered insights on streaks, strengths, and progress |
| 5 | **Dark Mode** | ✅ Complete | Persisted light/dark theme with smooth transitions |
| 6 | **CSV Export** | ✅ Complete | Download all data as CSV for backup or analysis |
| 7 | **Search & Filter** | ✅ Complete | Search by name, filter by difficulty, clear all option |
| 8 | **Advanced Stats** | ✅ Complete | Current streak, longest streak, average per day, total problems |
| 9 | **Accessibility** | ✅ Complete | WCAG 2.1 compliant, ARIA labels, keyboard navigation, screen reader support |
| 10 | **Production Code** | ✅ Complete | Error handling, XSS protection, responsive design, print styles |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 | CSS3 | Vanilla JavaScript (ES6+)
Storage:   Browser localStorage (per-user, no server needed)
Deployment: GitHub Pages (free, HTTPS)
Accessibility: WCAG 2.1, ARIA, keyboard navigation
Methodology: Vibe Coding — One Feature a Day
```

---

## 📁 Project Structure

```
coding-streak-tracker/
├── index.html      # Semantic HTML5 with ARIA attributes
├── style.css       # Modular CSS with dark theme variables
├── script.js       # All 10 days of logic with production-grade error handling
├── README.md       # Project documentation
└── .gitignore      # Git ignore rules
```

---

## 🏃‍♂️ Quick Start

### Run Locally

```bash
# Clone the repository
git clone https://github.com/student-SouravPatra/Coding-Streak-Tracker.git

# Navigate to project folder
cd Coding-Streak-Tracker

# Open in browser
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

Or simply double-click `index.html` — **no build step, no dependencies, no server required**.

### Live Demo

🌐 **https://student-souravpatra.github.io/coding-streak-tracker/**

---

## 🧠 How It Works

### Streak Calculation
The streak counts **consecutive calendar days** with at least one problem logged:
- Log a problem today → streak = 1
- Log again tomorrow → streak = 2
- Skip a day → streak resets to 0

### Calendar Heatmap
The past 365 days are visualized with color intensity based on problem count per day — just like GitHub's contribution graph.

### Data Persistence
All data is stored in your browser's `localStorage`. It survives page refreshes and browser restarts. No account needed, no server, no tracking.

### CSV Export
Export all your data for backup, analysis, or importing into other tools.

---

## ♿ Accessibility Features

- **WCAG 2.1 AA compliant** color contrast
- **ARIA labels** on all interactive elements
- **Keyboard navigation** — Tab through all controls, Enter to activate
- **Screen reader announcements** for dynamic changes
- **Skip to content** link for keyboard users
- **Reduced motion** support
- **Print styles** for offline records

---

## 🧪 Testing Checklist

- [ ] Add a problem → appears in list, streak updates
- [ ] Add multiple problems → sorted newest first
- [ ] Edit a problem → changes saved and reflected
- [ ] Delete a problem → confirmation dialog, removed from list
- [ ] Clear all → bulk delete with confirmation
- [ ] Search problems → filters in real-time
- [ ] Filter by difficulty → Easy/Medium/Hard badges
- [ ] Toggle dark mode → persists on refresh
- [ ] Export CSV → downloads valid CSV file
- [ ] Refresh page → data still there (localStorage)
- [ ] Keyboard navigation → Tab, Enter, Escape work
- [ ] Screen reader → ARIA announcements work
- [ ] Mobile responsive → works on all screen sizes

---

## 👨‍💻 Author

**Sourav Patra**  
Top 1% Developer | Coder | Builder | AI/ML Enthusiast

- 🌐 GitHub: [@student-SouravPatra](https://github.com/student-SouravPatra)
- 📱 Instagram: [@codingdil](https://instagram.com/codingdil)
- 📧 Email: patrasourav741@gmail.com

---

## 📄 License

MIT License — Free for personal and commercial use.

---

## 🏆 Why This Project Stands Out

| Typical Tutorial Project | Coding-Streak-Tracker |
|-------------------------|----------------------|
| Copied from a video | Built from scratch with full understanding |
| Breaks on first bug | Tested edge cases, validation built-in |
| Not deployed | Live on GitHub Pages with HTTPS |
| No methodology | Follows proven One-Feature-a-Day method |
| Single feature | **10 days of complete features** |
| Not accessible | WCAG 2.1 compliant, screen reader ready |
| No export | CSV export for data portability |
| No dark mode | Full light/dark theme with persistence |

---

> *"Pick one idea and build day 1 today."* — @codingdil

**Built with ❤️ using Vibe Coding | Deployed on GitHub Pages | Top 1% Developer Implementation | Accessible Worldwide**