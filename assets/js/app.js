// Gradientts Learning Portal - Global Application Script
import { courseData } from './course-data.js';

// Local Storage Migration for Curriculum v2
(function migrateLocalStorage() {
    if (localStorage.getItem('curriculum_version') === 'v2') {
        return;
    }
    
    const completedKey = 'completed_dimensionality-reduction';
    const oldCompleted = JSON.parse(localStorage.getItem(completedKey) || '[]');
    if (Array.isArray(oldCompleted) && oldCompleted.length > 0) {
        const newCompleted = oldCompleted.map(item => {
            if (item.startsWith('lesson-5-')) {
                return item.replace('lesson-5-', 'lesson-6-');
            } else if (item.startsWith('lesson-6-')) {
                return item.replace('lesson-6-', 'lesson-5-');
            } else if (item === 'quiz-module-5') {
                return 'quiz-module-6';
            } else if (item === 'quiz-module-6') {
                return 'quiz-module-5';
            }
            return item;
        });
        localStorage.setItem(completedKey, JSON.stringify(newCompleted));
    }
    
    const bookmarksKey = 'bookmarks_dimensionality-reduction';
    const oldBookmarks = JSON.parse(localStorage.getItem(bookmarksKey) || '[]');
    if (Array.isArray(oldBookmarks) && oldBookmarks.length > 0) {
        const newBookmarks = oldBookmarks.map(item => {
            if (item.startsWith('lesson-5-')) {
                return item.replace('lesson-5-', 'lesson-6-');
            } else if (item.startsWith('lesson-6-')) {
                return item.replace('lesson-6-', 'lesson-5-');
            }
            return item;
        });
        localStorage.setItem(bookmarksKey, JSON.stringify(newBookmarks));
    }
    
    localStorage.setItem('curriculum_version', 'v2');
})();

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initProfileDropdown();
    initSearchEngine();
    initLocalProgressCards();
    initDynamicCTALinks();
    initMobileMenuToggle();
});

// Theme System (default to dark theme)
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('light-mode')) {
            document.body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Profile Dropdown System
function initProfileDropdown() {
    const profileBadge = document.getElementById('profileBadge');
    const profileDropdown = document.getElementById('profileDropdown');
    
    if (profileBadge && profileDropdown) {
        profileBadge.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', () => {
            profileDropdown.classList.remove('show');
        });
    }

    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("Reset all course progress and log out?")) {
                localStorage.clear();
                window.location.href = getRelativePrefix() + 'index.html';
            }
        });
    }
}

// Get directory prefix based on active URL depth
function getRelativePrefix() {
    const path = window.location.pathname;
    if (path.includes('/courses/')) {
        return '../../';
    }
    return '';
}

// Global Search Engine
function initSearchEngine() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    // Enable search input
    searchInput.removeAttribute('disabled');

    // Create search overlay elements
    let searchResultsOverlay = document.getElementById('searchResultsOverlay');
    if (!searchResultsOverlay) {
        searchResultsOverlay = document.createElement('div');
        searchResultsOverlay.id = 'searchResultsOverlay';
        searchResultsOverlay.className = 'search-results-overlay';
        document.body.appendChild(searchResultsOverlay);
    }

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResultsOverlay.classList.remove('show');
            return;
        }

        const results = [];
        const prefix = getRelativePrefix();

        courseData.modules.forEach((mod, modIdx) => {
            // Match module name
            if (mod.title.toLowerCase().includes(query)) {
                results.push({
                    type: 'Module',
                    title: `Module ${modIdx + 1}: ${mod.title}`,
                    link: `${prefix}courses/dimensionality-reduction/player.html#module-${modIdx + 1}-lesson-0`
                });
            }

            // Match lesson titles or description text
            mod.lessons.forEach((les, lesIdx) => {
                const textToSearch = (les.title + ' ' + (les.objectives || '') + ' ' + (les.content || '')).toLowerCase();
                if (textToSearch.includes(query)) {
                    results.push({
                        type: 'Lesson',
                        title: les.title,
                        parent: `Module ${modIdx + 1}: ${mod.title}`,
                        link: `${prefix}courses/dimensionality-reduction/player.html#module-${modIdx + 1}-lesson-${lesIdx}`
                    });
                }
            });
        });

        // Render Results List
        if (results.length === 0) {
            searchResultsOverlay.innerHTML = `<div class="search-no-results">No matches found for "${query}"</div>`;
        } else {
            searchResultsOverlay.innerHTML = `
                <div class="search-results-header">Search Results (${results.length})</div>
                <div class="search-results-list">
                    ${results.map(res => `
                        <a href="${res.link}" class="search-result-item">
                            <span class="result-type-badge ${res.type.toLowerCase()}">${res.type}</span>
                            <div class="result-info">
                                <span class="result-title">${res.title}</span>
                                ${res.parent ? `<span class="result-parent">${res.parent}</span>` : ''}
                            </div>
                        </a>
                    `).join('')}
                </div>
            `;
        }

        // Show and position overlay relative to search bar
        searchResultsOverlay.classList.add('show');
        const rect = searchInput.getBoundingClientRect();
        searchResultsOverlay.style.top = `${rect.bottom + window.scrollY + 8}px`;
        searchResultsOverlay.style.left = `${rect.left + window.scrollX}px`;
        searchResultsOverlay.style.width = `${Math.max(300, rect.width)}px`;
    });

    // Hide search panel when clicking elsewhere
    document.addEventListener('click', (e) => {
        if (e.target !== searchInput && e.target !== searchResultsOverlay && !searchResultsOverlay.contains(e.target)) {
            searchResultsOverlay.classList.remove('show');
        }
    });
}

// Get the first incomplete lesson/quiz hash
export function getContinueLearningHash(courseId = 'dimensionality-reduction') {
    const completedItems = JSON.parse(localStorage.getItem(`completed_${courseId}`) || '[]');
    for (let mIdx = 0; mIdx < courseData.modules.length; mIdx++) {
        const mod = courseData.modules[mIdx];
        for (let lIdx = 0; lIdx < mod.lessons.length; lIdx++) {
            const les = mod.lessons[lIdx];
            if (!completedItems.includes(les.id)) {
                return `#module-${mIdx + 1}-lesson-${lIdx}`;
            }
        }
        if (!completedItems.includes(`quiz-${mod.id}`)) {
            return `#module-${mIdx + 1}-quiz`;
        }
    }
    return '#completion';
}

// Bind active continue learning links
function initDynamicCTALinks() {
    const hash = getContinueLearningHash('dimensionality-reduction');
    const prefix = getRelativePrefix();
    
    // Overview sidebar trigger link
    const sidebarCTA = document.querySelector('.overview-sidebar .btn-primary');
    if (sidebarCTA) {
        sidebarCTA.href = `${prefix}courses/dimensionality-reduction/player.html${hash}`;
    }

    // Dashboard resume button
    const dashboardResumeBtn = document.querySelector('.course-card-footer a.btn-primary');
    if (dashboardResumeBtn) {
        dashboardResumeBtn.href = `${prefix}courses/dimensionality-reduction/player.html${hash}`;
    }
}

// Get overall course progress dynamically from courseData
export function getCourseProgress(courseId = 'dimensionality-reduction') {
    let totalItems = 0;
    courseData.modules.forEach(mod => {
        totalItems += mod.lessons.length + 1; // Lessons + Quiz
    });
    const completedItems = JSON.parse(localStorage.getItem(`completed_${courseId}`) || '[]');
    if (totalItems === 0) return 0;
    return Math.min(100, Math.round((completedItems.length / totalItems) * 100));
}

// Update home page / catalog course cards progress
export function initLocalProgressCards() {
    const courseCardFill = document.querySelector('.course-progress-container .progress-bar-fill');
    const courseCardText = document.querySelector('.course-progress-container .progress-bar-labels strong');
    if (courseCardFill && courseCardText) {
        const progress = getCourseProgress('dimensionality-reduction');
        courseCardFill.style.width = `${progress}%`;
        courseCardText.textContent = `${progress}% Completed`;
    }
}

// Save dynamic progress state helper
export function markItemCompleted(courseId, itemId) {
    const completedKey = `completed_${courseId}`;
    const completedItems = JSON.parse(localStorage.getItem(completedKey) || '[]');
    
    if (!completedItems.includes(itemId)) {
        completedItems.push(itemId);
        localStorage.setItem(completedKey, JSON.stringify(completedItems));
        
        // Trigger achievements check
        checkAchievements(completedItems);
        
        // Re-init local progress cards displays
        initLocalProgressCards();
        initDynamicCTALinks();
    }
}

// Toggle Bookmarked Lesson state helper
export function toggleBookmark(courseId, lessonId) {
    const key = `bookmarks_${courseId}`;
    const bookmarks = JSON.parse(localStorage.getItem(key) || '[]');
    const index = bookmarks.indexOf(lessonId);
    
    if (index === -1) {
        bookmarks.push(lessonId);
        localStorage.setItem(key, JSON.stringify(bookmarks));
        return true; // Bookmarked
    } else {
        bookmarks.splice(index, 1);
        localStorage.setItem(key, JSON.stringify(bookmarks));
        return false; // Removed
    }
}

// Check Bookmark state
export function isBookmarked(courseId, lessonId) {
    const key = `bookmarks_${courseId}`;
    const bookmarks = JSON.parse(localStorage.getItem(key) || '[]');
    return bookmarks.includes(lessonId);
}

// Badge/Achievements Checker
function checkAchievements(completedItems) {
    const badgesKey = 'badges_unlocked';
    const unlocked = JSON.parse(localStorage.getItem(badgesKey) || '[]');
    
    const checkAndUnlock = (badgeId) => {
        if (!unlocked.includes(badgeId)) {
            unlocked.push(badgeId);
            localStorage.setItem(badgesKey, JSON.stringify(unlocked));
            showBadgeNotification(badgeId);
        }
    };
    
    if (completedItems.includes('quiz-module-2')) {
        checkAndUnlock('pca-pioneer');
    }
    if (completedItems.includes('quiz-module-3') && completedItems.includes('quiz-module-4')) {
        checkAndUnlock('manifold-master');
    }
    if (completedItems.includes('quiz-module-5')) {
        checkAndUnlock('neural-architect');
    }
    if (completedItems.includes('quiz-module-7')) {
        checkAndUnlock('dimensionality-specialist');
    }
}

// Floating Toast Notification for Badge Unlock
function showBadgeNotification(badgeId) {
    const badgeNames = {
        'pca-pioneer': 'PCA Pioneer',
        'manifold-master': 'Manifold Master',
        'neural-architect': 'Neural Architect',
        'dimensionality-specialist': 'Dimensionality Specialist'
    };
    
    const name = badgeNames[badgeId] || 'New Achievement';
    
    const toast = document.createElement('div');
    toast.className = 'badge-toast';
    toast.innerHTML = `
        <div class="toast-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--warning)" stroke-width="2" fill="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        <div class="toast-content">
            <span class="toast-title">Badge Unlocked!</span>
            <span class="toast-desc">${name}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Mobile header menu drawer toggle
function initMobileMenuToggle() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navbar = document.querySelector('.navbar');
    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !expanded);
            navbar.classList.toggle('show');
        });
        
        // Collapse mobile menu upon document click
        document.addEventListener('click', (e) => {
            if (!mobileToggle.contains(e.target) && !navbar.contains(e.target)) {
                navbar.classList.remove('show');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}
