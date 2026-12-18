// Coding Streak Tracker - JavaScript
// Day 1: Log problem, see list, track streak

// Get references to DOM elements
const problemInput = document.getElementById('problemInput');
const linkInput = document.getElementById('linkInput');
const difficultySelect = document.getElementById('difficultySelect');
const addBtn = document.getElementById('addBtn');
const problemList = document.getElementById('problemList');
const streakDisplay = document.getElementById('streakDisplay');

// Load problems from localStorage
let problems = JSON.parse(localStorage.getItem('codingStreakProblems')) || [];

// Calculate streak (consecutive days with at least one problem)
function calculateStreak() {
    if (problems.length === 0) return 0;

    // Get unique dates with problems, sorted newest first
    const datesWithProblems = [...new Set(problems.map(p => p.date))].sort().reverse();

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < datesWithProblems.length; i++) {
        const checkDate = new Date(datesWithProblems[i]);
        checkDate.setHours(0, 0, 0, 0);

        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);

        if (checkDate.getTime() === expectedDate.getTime()) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}

// Add problem when button is clicked
addBtn.addEventListener('click', function () {
    const name = problemInput.value.trim();
    const link = linkInput.value.trim();
    const difficulty = difficultySelect.value;

    if (name === '') {
        alert('Please enter a problem name.');
        return;
    }

    const today = new Date().toISOString().split('T')[0];

    const problem = {
        id: Date.now(),
        name: name,
        link: link,
        difficulty: difficulty,
        date: today
    };

    problems.push(problem);

    // Save to localStorage
    localStorage.setItem('codingStreakProblems', JSON.stringify(problems));

    // Clear inputs
    problemInput.value = '';
    linkInput.value = '';
    difficultySelect.selectedIndex = 0;

    // Re-render
    renderProblems();
    updateStreak();
});

// Render problems and streak
function renderProblems() {
    problemList.innerHTML = '';

    // Sort problems: newest first
    const sorted = [...problems].sort((a, b) => b.id - a.id);

    if (sorted.length === 0) {
        problemList.innerHTML = '<li class="empty-state">No problems logged yet. Start your streak today!</li>';
        return;
    }

    for (let i = 0; i < sorted.length; i++) {
        const problem = sorted[i];

        const li = document.createElement('li');
        li.className = 'problem-item';

        const difficultyClass = 'difficulty-' + problem.difficulty;
        const difficultyLabel = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }[problem.difficulty];

        const linkHtml = problem.link
            ? `<a href="${problem.link}" target="_blank" class="problem-link" rel="noopener">🔗 View problem</a>`
            : '';

        li.innerHTML = `
            <div class="problem-details">
                <span class="problem-name">${problem.name}</span>
                ${linkHtml}
            </div>
            <span class="problem-difficulty ${difficultyClass}">${difficultyLabel}</span>
        `;

        problemList.appendChild(li);
    }
}

// Update streak display
function updateStreak() {
    const streak = calculateStreak();
    streakDisplay.textContent = streak;
}

// Initialize on load
renderProblems();
updateStreak();