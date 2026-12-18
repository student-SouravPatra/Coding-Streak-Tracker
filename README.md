# 🔥 Coding-Streak-Tracker

> **Top 1% Software | Most Advanced Features | Real-Life Usable | Accessible for Developers Worldwide**

A professional-grade coding streak tracker with **10 days of features**: problem logging, streak calculation, calendar heatmap, AI-powered insights, dark mode, CSV export, edit/delete, search, filtering, and full WCAG 2.1 accessibility. Built using the **Vibe Coding** one-feature-a-day method.

**Live Demo:** https://student-souravpatra.github.io/Coding-Streak-Tracker/
**Source Code:** https://github.com/student-SouravPatra/Coding-Streak-Tracker

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-4CAF50?style=for-the-badge)](https://web.dev/progressive-web-apps/)
[![Accessibility WCAG 2.1](https://img.shields.io/badge/a11y-WCAG%202.1-blue?style=for-the-badge)](https://www.w3.org/WAI/WCAG21/quickref/)
[![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 🎯 Overview

**Coding-Streak-Tracker** is a production-ready, world-class streak tracking application designed for developers worldwide. It helps you maintain coding consistency by logging daily problems, visualizing progress with GitHub-style heatmaps, and providing AI-powered weekly insights.

Whether you're preparing for interviews, practicing competitive programming, or building a daily coding habit, this tracker scales with you — from your first problem to your thousandth.

**No server. No account. No tracking. Just open `index.html` and start coding.**

---

## 🚀 Features (Days 1-10 Complete)

| Day | Feature | Status | Description |
|-----|---------|--------|-------------|
| 1 | **Problem Logging** | ✅ Complete | Add problems with name, optional link, and difficulty (Easy/Medium/Hard) |
| 2 | **Edit & Delete** | ✅ Complete | Full CRUD with professional modal dialogs and confirmation |
| 3 | **Calendar Heatmap** | ✅ Complete | GitHub-style activity heatmap for the past 365 days |
| 4 | **AI Weekly Review** | ✅ Complete | AI-powered insights on streaks, strengths, and progress |
| 5 | **Dark Mode** | ✅ Complete | Persisted light/dark theme with smooth transitions |
| 6 | **CSV Export** | ✅ Complete | Download all data as CSV for backup or analysis |
| 7 | **Search & Filter** | ✅ Complete | Search by name, filter by difficulty, clear all option |
| 8 | **Advanced Stats** | ✅ Complete | Current streak, longest streak, average per day, total problems |
| 9 | **Accessibility** | ✅ Complete | WCAG 2.1 compliant, ARIA labels, keyboard navigation, screen reader support |
| 10 | **Production Code** | ✅ Complete | Error handling, XSS protection, responsive design, print styles |

---

## 📋 End-to-End Field Documentation

### Add Problem Form

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| **Problem Name** | `text` | ✅ Yes | The name of the coding problem you solved | Max 200 characters, cannot be empty |
| **Problem Link** | `url` | ❌ No | URL to the problem (LeetCode, GeeksforGeeks, HackerRank, etc.) | Must be a valid URL if provided |
| **Difficulty** | `select` | ✅ Yes (default: Easy) | Difficulty level of the problem | Options: Easy, Medium, Hard |

### Edit Modal Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Problem Name** | `text` | ✅ Yes | Edit the problem name |
| **Problem Link** | `url` | ❌ No | Edit or remove the problem link |
| **Difficulty** | `select` | ✅ Yes | Change the difficulty level |
| **Date Logged** | `text` (readonly) | ❌ No | Display-only field showing when the problem was originally logged |

### Delete Confirmation

| Element | Description |
|---------|-------------|
| **Problem Name** | Shows the name of the problem to be deleted |
| **Warning Text** | Explains that the action cannot be undone |
| **Cancel Button** | Closes the dialog without deleting |
| **Delete Permanently Button** | Removes the problem from localStorage |

### Statistics Dashboard

| Stat | Description | Calculation |
|------|-------------|-------------|
| **Current Streak** | Consecutive days with at least one problem logged | Counts back from today, resets on skipped days |
| **Problems Solved** | Total number of problems logged | Count of all problem entries |
| **Longest Streak** | Best streak record ever achieved | Maximum consecutive days in history |
| **Avg Per Day** | Average problems per active day | Total problems ÷ active days |

### Calendar Heatmap

| Element | Description |
|---------|-------------|
| **Grid** | 7 columns (days of week) × ~52 rows (weeks of year) |
| **Color Levels** | 4 intensity levels based on problem count per day |
| **Tooltip** | Shows exact count and date on hover |
| **Aria-label** | Screen reader announces count and date |

### AI Weekly Insights

| Insight | Description |
|---------|-------------|
| Current Streak | Your active consecutive-day streak |
| Problems Solved | Total count and active days |
| Longest Streak | Your personal best record |
| Average | Problems per active day |
| Strength Area | Your most-practiced difficulty level |
| Motivational Message | Context-aware encouragement based on streak |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 | CSS3 | Vanilla JavaScript (ES6+)
Storage:   Browser localStorage (per-user, no server needed)
Deployment: GitHub Pages (free, HTTPS)
Accessibility: WCAG 2.1 AA, ARIA, keyboard navigation, screen reader support
Methodology: Vibe Coding — One Feature a Day
License: MIT
```

---

## 📁 Project Structure

```
coding-streak-tracker/
├── index.html      # Semantic HTML5 with ARIA attributes, edit/delete modals
├── style.css       # Modular CSS with CSS variables, dark theme, responsive design
├── script.js       # All 10 days of logic with JSDoc, production-grade error handling
├── README.md       # Project documentation (this file)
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

🌐 **https://student-souravpatra.github.io/Coding-Streak-Tracker/**

---

## 🧠 How It Works

### Streak Calculation
The streak counts **consecutive calendar days** with at least one problem logged:
- Log a problem today → streak = 1
- Log again tomorrow → streak = 2
- Skip a day → streak resets to 0

### Calendar Heatmap
The past 365 days are visualized with color intensity based on problem count per day — exactly like GitHub's contribution graph. Each cell shows a tooltip with the count and date.

### Data Persistence
All data is stored in your browser's `localStorage`. It survives page refreshes and browser restarts. No account needed, no server, no tracking, no data leaves your browser.

### CSV Export
Export all your data for backup, analysis, or importing into other tools. The CSV includes: ID, Problem Name, Link, Difficulty, Date, Created At, Updated At.

### Edit & Delete
- **Edit**: Click the pencil icon on any problem to open the edit modal. Change name, link, or difficulty. Click "Save Changes" to persist.
- **Delete**: Click the trash icon on any problem. Confirm in the delete dialog. The problem is permanently removed from localStorage.

---

## ♿ Accessibility Features (WCAG 2.1 AA)

| Feature | Implementation |
|---------|---------------|
| Color Contrast | Meets WCAG 2.1 AA contrast ratios in both light and dark themes |
| ARIA Labels | All interactive elements have descriptive aria-labels |
| Keyboard Navigation | Full Tab order, Enter to activate, Escape to close modals |
| Screen Reader | Live region announcements for dynamic changes (add, edit, delete, filter) |
| Skip to Content | Link at top of page for keyboard users |
| Focus Management | Focus traps in modals, visible focus indicators |
| Reduced Motion | Respects `prefers-reduced-motion` system preference |
| Print Styles | Optimized stylesheet for printing problem lists |

---

## 🧪 Testing Checklist

- [ ] Add a problem → appears in list, streak updates immediately
- [ ] Add multiple problems → sorted newest first
- [ ] Edit a problem → modal opens, changes saved and reflected
- [ ] Delete a problem → confirmation dialog, removed from list
- [ ] Clear all → bulk delete with confirmation dialog
- [ ] Search problems → filters in real-time as you type
- [ ] Filter by difficulty → Easy/Medium/Hard badges work correctly
- [ ] Toggle dark mode → theme changes and persists on refresh
- [ ] Export CSV → downloads valid CSV file with all data
- [ ] Refresh page → data still there (localStorage persistence)
- [ ] Keyboard navigation → Tab, Enter, Escape all work
- [ ] Screen reader → ARIA announcements work for all actions
- [ ] Mobile responsive → works on all screen sizes (320px+)
- [ ] Invalid URL → shows validation error
- [ ] Empty name → shows validation error, prevents submission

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
| Copied from a video | Built from scratch with full understanding of every line |
| Breaks on first bug | Tested edge cases, validation built-in |
| Not deployed | Live on GitHub Pages with HTTPS |
| No methodology | Follows proven One-Feature-a-Day method |
| Single feature | **10 days of complete, production-ready features** |
| Not accessible | WCAG 2.1 compliant, screen reader ready |
| No export | CSV export for data portability |
| No dark mode | Full light/dark theme with persistence |
| No edit/delete | Full CRUD with professional modals |
| No documentation | Comprehensive end-to-end field documentation |

---

> *"Pick one idea and build day 1 today."* — @codingdil

**Built with ❤️ using Vibe Coding | Deployed on GitHub Pages | Top 1% Developer Implementation | Accessible for Developers Worldwide**