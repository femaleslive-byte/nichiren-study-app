/* ============================================
   True Buddhism Study — Application Logic
   Navigation, quiz engine, progress tracking
   ============================================ */

// --- State ---
let currentSection = 'home';
let previousSection = 'home';
let currentVideoData = null;
let currentQuizAnswers = {};
let quizSubmitted = false;

// --- Storage Key ---
const STORAGE_KEY = 'trueBuddhismProgress';

// --- Progress Helpers ---
function getProgress() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : { completed: {}, scores: {} };
    } catch (e) {
        return { completed: {}, scores: {} };
    }
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getTotalAwards() {
    const progress = getProgress();
    return Object.values(progress.completed).filter(Boolean).length;
}

function getCurrentLevel() {
    const awards = getTotalAwards();
    let level = PROGRESS_LEVELS[0];
    for (const l of PROGRESS_LEVELS) {
        if (awards >= l.minAwards) level = l;
    }
    return level;
}

function getNextLevel() {
    const awards = getTotalAwards();
    for (const l of PROGRESS_LEVELS) {
        if (awards < l.minAwards) return l;
    }
    return null;
}

// --- Navigation ---
function navigateTo(section) {
    if (section !== 'player') {
        previousSection = currentSection;
    }

    // Hide all sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

    // Show target section
    const target = document.getElementById('section-' + section);
    if (target) {
        target.classList.add('active');
    }

    // Update nav active state
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === section);
    });

    currentSection = section;

    // Update hash (not for player)
    if (section !== 'player') {
        history.pushState(null, '', '#' + section);
    }

    // Re-render dynamic sections
    if (section === 'home') renderHeroStats();
    if (section === 'progress') renderProgress();

    // Scroll to top
    window.scrollTo(0, 0);
}

function goBack() {
    // Stop any playing video
    document.getElementById('videoFrame').src = '';
    navigateTo(previousSection || 'home');
}

function toggleMobileMenu() {
    const nav = document.getElementById('mobileNav');
    nav.classList.toggle('open');
}

// --- Video List Rendering ---
function renderVideoList(containerId, data, sectionType) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const progress = getProgress();
    container.innerHTML = '';

    data.forEach((item, index) => {
        const isCompleted = progress.completed[item.id];
        const score = progress.scores[item.id];

        const card = document.createElement('div');
        card.className = 'video-card';
        card.onclick = () => openVideo(sectionType, index);

        const numberDiv = document.createElement('div');
        numberDiv.className = 'video-card-number' + (isCompleted ? ' completed' : '');
        numberDiv.textContent = isCompleted ? '✓' : (index + 1);

        const infoDiv = document.createElement('div');
        infoDiv.className = 'video-card-info';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'video-card-title';
        titleDiv.textContent = item.title;

        const subtitleDiv = document.createElement('div');
        subtitleDiv.className = 'video-card-subtitle';
        if (item.topics && item.topics.length > 0) {
            subtitleDiv.textContent = item.topics.length + ' term' + (item.topics.length !== 1 ? 's' : '');
        } else if (item.chapter) {
            subtitleDiv.textContent = 'Chapter ' + item.chapter;
        } else {
            subtitleDiv.textContent = 'Video lesson';
        }

        infoDiv.appendChild(titleDiv);
        infoDiv.appendChild(subtitleDiv);

        card.appendChild(numberDiv);
        card.appendChild(infoDiv);

        // Badge
        if (isCompleted) {
            const badge = document.createElement('span');
            badge.className = 'video-card-badge badge-completed';
            badge.textContent = '✓ ' + score + '%';
            card.appendChild(badge);
        } else {
            const badge = document.createElement('span');
            badge.className = 'video-card-badge badge-quiz';
            badge.textContent = item.quiz.length + ' Q';
            card.appendChild(badge);
        }

        container.appendChild(card);
    });
}

// --- Open Video / Player ---
function openVideo(sectionType, index) {
    let data;
    switch (sectionType) {
        case 'history': data = HISTORY_DATA; break;
        case 'terminology': data = TERMINOLOGY_DATA; break;
        case 'doctrine': data = DOCTRINE_DATA; break;
        default: return;
    }

    const item = data[index];
    if (!item) return;

    currentVideoData = item;
    previousSection = sectionType;

    // Set title
    document.getElementById('playerTitle').textContent = item.title;

    // Set video
    document.getElementById('videoFrame').src =
        'https://www.youtube.com/embed/' + item.youtubeId + '?rel=0';

    // Set topics
    const topicsContainer = document.getElementById('playerTopics');
    if (item.topics && item.topics.length > 0) {
        topicsContainer.innerHTML = '<h4>Topics Covered</h4><div class="topics-list">' +
            item.topics.map(t => '<span class="topic-tag">' + escapeHtml(t) + '</span>').join('') +
            '</div>';
        topicsContainer.style.display = 'block';
    } else {
        topicsContainer.style.display = 'none';
    }

    // Render quiz
    renderQuiz(item);

    // Navigate to player
    navigateTo('player');
}

// --- Quiz Rendering ---
function renderQuiz(item) {
    currentQuizAnswers = {};
    quizSubmitted = false;

    const container = document.getElementById('quizContainer');
    const progress = getProgress();
    const previouslyCompleted = progress.completed[item.id];

    let html = '';

    item.quiz.forEach((q, qi) => {
        html += '<div class="quiz-question" id="qq-' + qi + '">';
        html += '<div class="quiz-question-text">';
        html += '<span class="quiz-question-number">' + (qi + 1) + '.</span>';
        html += '<span>' + escapeHtml(q.question) + '</span>';
        html += '</div>';

        if (q.type === 'truefalse') {
            html += '<div class="quiz-tf-options">';
            html += '<button class="quiz-tf-btn" data-qi="' + qi + '" data-val="true" onclick="selectTF(' + qi + ', true)">True</button>';
            html += '<button class="quiz-tf-btn" data-qi="' + qi + '" data-val="false" onclick="selectTF(' + qi + ', false)">False</button>';
            html += '</div>';
        } else {
            html += '<div class="quiz-options">';
            const letters = ['A', 'B', 'C', 'D'];
            q.options.forEach((opt, oi) => {
                html += '<div class="quiz-option" data-qi="' + qi + '" data-oi="' + oi + '" onclick="selectOption(' + qi + ', ' + oi + ')">';
                html += '<span class="quiz-option-letter">' + letters[oi] + '</span>';
                html += '<span>' + escapeHtml(opt) + '</span>';
                html += '</div>';
            });
            html += '</div>';
        }

        html += '</div>';
    });

    html += '<div class="quiz-actions">';
    if (previouslyCompleted) {
        html += '<p style="color: var(--color-success); font-weight: 700; margin-bottom: 12px;">✓ Previously completed with ' + progress.scores[item.id] + '%</p>';
    }
    html += '<button class="btn btn-primary btn-lg" id="quizSubmitBtn" onclick="submitQuiz()">Submit Answers</button>';
    html += '</div>';

    container.innerHTML = html;
}

function selectOption(qi, oi) {
    if (quizSubmitted) return;

    currentQuizAnswers[qi] = oi;

    // Update UI
    document.querySelectorAll('[data-qi="' + qi + '"].quiz-option').forEach(el => {
        el.classList.toggle('selected', parseInt(el.dataset.oi) === oi);
    });
}

function selectTF(qi, val) {
    if (quizSubmitted) return;

    currentQuizAnswers[qi] = val;

    // Update UI
    document.querySelectorAll('.quiz-tf-btn[data-qi="' + qi + '"]').forEach(el => {
        el.classList.toggle('selected', (el.dataset.val === String(val)));
    });
}

function submitQuiz() {
    if (quizSubmitted) return;
    if (!currentVideoData) return;

    const quiz = currentVideoData.quiz;
    const total = quiz.length;
    let correct = 0;

    // Check if all questions answered
    const unanswered = quiz.filter((_, i) => currentQuizAnswers[i] === undefined);
    if (unanswered.length > 0) {
        alert('Please answer all ' + total + ' questions before submitting.');
        return;
    }

    quizSubmitted = true;

    // Grade and show feedback
    quiz.forEach((q, qi) => {
        const userAnswer = currentQuizAnswers[qi];
        const isCorrect = (userAnswer === q.answer);
        if (isCorrect) correct++;

        if (q.type === 'truefalse') {
            document.querySelectorAll('.quiz-tf-btn[data-qi="' + qi + '"]').forEach(el => {
                const btnVal = el.dataset.val === 'true' ? true : false;
                if (btnVal === q.answer) {
                    el.classList.add('correct');
                } else if (btnVal === userAnswer && !isCorrect) {
                    el.classList.add('incorrect');
                }
            });
        } else {
            document.querySelectorAll('[data-qi="' + qi + '"].quiz-option').forEach(el => {
                const optIndex = parseInt(el.dataset.oi);
                if (optIndex === q.answer) {
                    el.classList.add('correct');
                } else if (optIndex === userAnswer && !isCorrect) {
                    el.classList.add('incorrect');
                }
            });
        }
    });

    const score = Math.round((correct / total) * 100);
    const passed = score >= 75;

    // Save progress
    if (passed) {
        const progress = getProgress();
        progress.completed[currentVideoData.id] = true;
        progress.scores[currentVideoData.id] = score;
        saveProgress(progress);
    }

    // Show result
    const container = document.getElementById('quizContainer');
    let resultHtml = '<div class="quiz-result">';

    if (passed) {
        resultHtml += '<div class="quiz-result-icon">🎉</div>';
        resultHtml += '<h3>Excellent!</h3>';
        resultHtml += '<p>You scored ' + correct + '/' + total + ' (' + score + '%)</p>';
        resultHtml += '<div class="award-earned">🏅 Award Earned!</div>';
    } else {
        resultHtml += '<div class="quiz-result-icon">📝</div>';
        resultHtml += '<h3>Keep Studying!</h3>';
        resultHtml += '<p>You scored ' + correct + '/' + total + ' (' + score + '%). You need 75% to earn an award.</p>';
    }

    resultHtml += '<div class="quiz-result-actions">';
    resultHtml += '<button class="btn btn-outline" onclick="retakeQuiz()">Retake Quiz</button>';
    resultHtml += '<button class="btn btn-primary" onclick="goBack()">Back to List</button>';
    resultHtml += '</div></div>';

    // Append result below the questions
    const actionsDiv = container.querySelector('.quiz-actions');
    if (actionsDiv) {
        actionsDiv.innerHTML = resultHtml;
    }

    // Scroll to result
    actionsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function retakeQuiz() {
    if (currentVideoData) {
        renderQuiz(currentVideoData);
    }
}

// --- Hero Stats ---
function renderHeroStats() {
    const container = document.getElementById('heroStats');
    if (!container) return;

    const progress = getProgress();
    const totalAwards = getTotalAwards();
    const level = getCurrentLevel();
    const totalVideos = HISTORY_DATA.length + TERMINOLOGY_DATA.length + DOCTRINE_DATA.length;

    container.innerHTML = `
        <div class="hero-stat">
            <div class="hero-stat-value">${totalVideos}</div>
            <div class="hero-stat-label">Video Lessons</div>
        </div>
        <div class="hero-stat">
            <div class="hero-stat-value">${totalAwards}</div>
            <div class="hero-stat-label">Awards Earned</div>
        </div>
        <div class="hero-stat">
            <div class="hero-stat-value">${level.emoji} ${level.name}</div>
            <div class="hero-stat-label">Current Level</div>
        </div>
    `;
}

// --- Temple Grid ---
function renderTemples() {
    const container = document.getElementById('templeGrid');
    if (!container) return;

    container.innerHTML = '';

    // Head temple first
    const sorted = [...TEMPLE_DATA].sort((a, b) => (b.isHead ? 1 : 0) - (a.isHead ? 1 : 0));

    sorted.forEach(temple => {
        const card = document.createElement('div');
        card.className = 'temple-card' + (temple.isHead ? ' temple-head' : '');

        card.innerHTML = `
            <div class="temple-card-name">${escapeHtml(temple.name)}</div>
            <div class="temple-card-location">${escapeHtml(temple.location)}</div>
            <a class="temple-card-link" href="${temple.website}" target="_blank" rel="noopener">
                Visit Website →
            </a>
        `;

        container.appendChild(card);
    });
}

// --- Progress Dashboard ---
function renderProgress() {
    const container = document.getElementById('progressDashboard');
    if (!container) return;

    const progress = getProgress();
    const totalAwards = getTotalAwards();
    const level = getCurrentLevel();
    const nextLevel = getNextLevel();

    // All video data combined for award tracking
    const allData = [
        { name: '📜 History', data: HISTORY_DATA },
        { name: '📖 Terminology', data: TERMINOLOGY_DATA },
        { name: '🪷 Doctrine & Practice', data: DOCTRINE_DATA }
    ];

    const totalPossible = HISTORY_DATA.length + TERMINOLOGY_DATA.length + DOCTRINE_DATA.length;

    // Level class
    const levelClass = 'level-' + level.name.toLowerCase().replace(/ /g, '-');

    let html = '';

    // Status card
    html += '<div class="progress-status-card">';
    html += '<div class="progress-status-title">Your Study Level</div>';
    html += '<div class="progress-status-level ' + levelClass + '">' + level.emoji + ' ' + level.name + '</div>';
    html += '<p style="color: var(--color-text-light); font-size: 14px;">' + totalAwards + ' of ' + totalPossible + ' awards earned</p>';

    if (nextLevel) {
        const progressPct = nextLevel.minAwards > 0
            ? Math.min(100, Math.round((totalAwards / nextLevel.minAwards) * 100))
            : 100;
        html += '<div class="progress-bar-container">';
        html += '<div class="progress-bar-label"><span>' + level.name + '</span><span>' + nextLevel.name + ' (' + nextLevel.minAwards + ')</span></div>';
        html += '<div class="progress-bar"><div class="progress-bar-fill" style="width: ' + progressPct + '%"></div></div>';
        html += '</div>';
    }

    html += '</div>';

    // Section cards
    html += '<div class="progress-sections">';
    allData.forEach(section => {
        const completed = section.data.filter(d => progress.completed[d.id]).length;
        const total = section.data.length;
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

        html += '<div class="progress-section-card">';
        html += '<h4>' + section.name + '</h4>';
        html += '<div class="progress-section-stats">' + completed + ' / ' + total + ' completed (' + pct + '%)</div>';
        html += '<div class="mini-bar"><div class="mini-bar-fill" style="width: ' + pct + '%"></div></div>';
        html += '</div>';
    });
    html += '</div>';

    // Awards grid
    html += '<div class="progress-awards">';
    html += '<h3>🏅 Awards</h3>';
    html += '<div class="awards-grid">';

    const allItems = [...HISTORY_DATA, ...TERMINOLOGY_DATA, ...DOCTRINE_DATA];
    allItems.forEach(item => {
        const earned = progress.completed[item.id];
        const score = progress.scores[item.id];
        html += '<div class="award-item ' + (earned ? 'earned' : 'locked') + '">';
        html += '<span class="award-icon">' + (earned ? '🏅' : '🔒') + '</span>';
        html += '<span>' + escapeHtml(item.title) + (earned ? ' (' + score + '%)' : '') + '</span>';
        html += '</div>';
    });

    html += '</div></div>';

    // Reset button
    html += '<div class="progress-reset">';
    html += '<button class="btn-reset" onclick="resetProgress()">Reset All Progress</button>';
    html += '</div>';

    container.innerHTML = html;
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        renderProgress();
        renderHeroStats();
        // Re-render video lists
        renderVideoList('historyList', HISTORY_DATA, 'history');
        renderVideoList('terminologyList', TERMINOLOGY_DATA, 'terminology');
        renderVideoList('doctrineList', DOCTRINE_DATA, 'doctrine');
    }
}

// --- Utility ---
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// --- Hash Routing ---
function handleHash() {
    const hash = location.hash.replace('#', '') || 'home';
    const validSections = ['home', 'history', 'terminology', 'doctrine', 'temples', 'progress'];
    if (validSections.includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    // Render all video lists
    renderVideoList('historyList', HISTORY_DATA, 'history');
    renderVideoList('terminologyList', TERMINOLOGY_DATA, 'terminology');
    renderVideoList('doctrineList', DOCTRINE_DATA, 'doctrine');

    // Render temples
    renderTemples();

    // Render hero stats
    renderHeroStats();

    // Handle initial hash
    handleHash();
});

// Listen for hash changes
window.addEventListener('hashchange', handleHash);
