// Gradientts Learning Portal - LMS Course Player Controller
import { courseData } from './course-data.js';
import { markItemCompleted, getCourseProgress, toggleBookmark, isBookmarked, getContinueLearningHash } from './app.js';
import { getVisualization } from './visualization-mapper.js';

let activeModuleIndex = 0;
let activeLessonIndex = 0;
let isQuizActive = false;

document.addEventListener('DOMContentLoaded', () => {
    initPlayer();
});

function initPlayer() {
    // Initial routing based on URL hash
    route();
    
    // Listen for hash changes
    window.addEventListener('hashchange', () => {
        route();
    });

    // Sidebar collapser via event delegation
    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('#toggleSidebarInline');
        if (toggleBtn) {
            const sidebar = document.querySelector('.course-sidebar');
            if (sidebar) {
                sidebar.classList.toggle('collapsed');
            }
        }
    });
}

// Router based on URL Hash
function route() {
    const hash = window.location.hash;
    const contentArea = document.getElementById('playerContentArea');
    if (!contentArea) return;
    
    if (!hash) {
        // Continue Learning redirection
        const targetHash = getContinueLearningHash('dimensionality-reduction');
        window.location.hash = targetHash;
        return;
    }
    
    if (hash === '#completion') {
        renderCompletionView(contentArea);
        renderSidebar();
        return;
    }
    
    const parts = hash.substring(1).split('-');
    // Format: #module-1-lesson-0 or #module-1-quiz
    if (parts[0] === 'module') {
        const modId = parseInt(parts[1]);
        const modIdx = modId - 1;
        
        if (modIdx >= 0 && modIdx < courseData.modules.length) {
            activeModuleIndex = modIdx;
            if (parts[2] === 'lesson') {
                const lesIdx = parseInt(parts[3]);
                if (lesIdx >= 0 && lesIdx < courseData.modules[modIdx].lessons.length) {
                    activeLessonIndex = lesIdx;
                    isQuizActive = false;
                }
            } else if (parts[2] === 'quiz') {
                isQuizActive = true;
            }
        }
    }
    
    // Render content
    renderContent(contentArea);
    
    // Render sidebar
    renderSidebar();
    
    // Auto-collapse sidebar drawer on mobile devices upon navigation
    const sidebar = document.querySelector('.course-sidebar');
    if (sidebar && window.innerWidth < 992) {
        sidebar.classList.add('collapsed');
    }
    
    // Automatically scroll the lesson content container and the browser window to the top
    const contentContainer = document.querySelector('.course-player-content');
    if (contentContainer) {
        contentContainer.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Sidebar Curriculum Builder with Module Progress
function renderSidebar() {
    const outlineContainer = document.getElementById('curriculumOutline');
    if (!outlineContainer) return;
    
    outlineContainer.innerHTML = '';
    
    const completedItems = JSON.parse(localStorage.getItem('completed_dimensionality-reduction') || '[]');
    const isCurrentlyCompletion = window.location.hash === '#completion';
    
    courseData.modules.forEach((mod, modIdx) => {
        const moduleCard = document.createElement('div');
        const isActiveMod = !isCurrentlyCompletion && modIdx === activeModuleIndex;
        moduleCard.className = `sidebar-module ${isActiveMod ? 'active' : ''}`;
        
        // Calculate Module Progress
        const lessonsCount = mod.lessons.length;
        const completedLessons = mod.lessons.filter(les => completedItems.includes(les.id)).length;
        const isQuizCompleted = completedItems.includes(`quiz-${mod.id}`);
        const totalItemsCount = lessonsCount + 1; // Lessons + Quiz
        const completedItemsCount = completedLessons + (isQuizCompleted ? 1 : 0);
        const moduleProgressPct = Math.round((completedItemsCount / totalItemsCount) * 100);
        
        // Define Module Status Indicator (No Emojis)
        let statusText = 'Not Started';
        let statusClass = 'not-started';
        if (completedItemsCount === totalItemsCount) {
            statusText = 'Completed';
            statusClass = 'completed';
        } else if (completedItemsCount > 0) {
            statusText = 'In Progress';
            statusClass = 'in-progress';
        }
        
        moduleCard.innerHTML = `
            <div class="module-header" data-index="${modIdx}">
                <div class="module-title-wrapper">
                    <span class="module-status-badge ${statusClass}">${statusText}</span>
                    <span class="module-title">Module ${modIdx + 1}: ${mod.title}</span>
                </div>
                <span class="module-progress-frac">${completedItemsCount}/${totalItemsCount}</span>
            </div>
            
            <div class="module-lessons-list" style="display: ${isActiveMod ? 'block' : 'none'};">
                <!-- Module Progress Bar -->
                <div class="sidebar-module-progress-box">
                    <div class="sidebar-mp-labels">
                        <span>Progress</span>
                        <strong>${moduleProgressPct}%</strong>
                    </div>
                    <div class="sidebar-mp-bar">
                        <div class="sidebar-mp-fill" style="width: ${moduleProgressPct}%;"></div>
                    </div>
                </div>
                
                ${mod.lessons.map((les, lesIdx) => {
                    const isCompleted = completedItems.includes(les.id);
                    const isCurrent = !isCurrentlyCompletion && !isQuizActive && modIdx === activeModuleIndex && lesIdx === activeLessonIndex;
                    
                    let lesStatus = '';
                    if (isCompleted) {
                        lesStatus = `<svg viewBox="0 0 24 24" stroke="var(--success)" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"/></svg>`;
                    } else if (isCurrent) {
                        lesStatus = `<svg viewBox="0 0 24 24" stroke="var(--secondary)" stroke-width="3.5" fill="none"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3" fill="var(--secondary)"/></svg>`;
                    } else {
                        lesStatus = `<svg viewBox="0 0 24 24" stroke="var(--text-muted)" stroke-width="2" fill="none"><circle cx="12" cy="12" r="7"/></svg>`;
                    }
                    
                    return `
                        <div class="sidebar-lesson-wrapper">
                            <a href="#${mod.id}-lesson-${lesIdx}" class="sidebar-lesson-link ${isCurrent ? 'active' : ''} ${isCompleted ? 'completed' : ''}">
                                <span class="lesson-status-bullet">${lesStatus}</span>
                                <span class="lesson-link-text">${les.title}</span>
                            </a>
                        </div>
                    `;
                }).join('')}
                
                <a href="#${mod.id}-quiz" class="sidebar-lesson-link sidebar-quiz-link ${!isCurrentlyCompletion && isQuizActive && isActiveMod ? 'active' : ''} ${isQuizCompleted ? 'completed' : ''}">
                    <span class="lesson-status-bullet">
                        ${isQuizCompleted 
                            ? `<svg viewBox="0 0 24 24" stroke="var(--warning)" stroke-width="2" fill="none"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`
                            : `<svg viewBox="0 0 24 24" stroke="var(--text-muted)" stroke-width="2" fill="none"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
                        }
                    </span>
                    <span class="lesson-link-text">Assessment Quiz</span>
                </a>
            </div>
        `;
        
        outlineContainer.appendChild(moduleCard);
        
        // Collapse/expand toggle
        const header = moduleCard.querySelector('.module-header');
        header.addEventListener('click', () => {
            const list = moduleCard.querySelector('.module-lessons-list');
            const isCurrentlyOpen = list.style.display === 'block';
            
            document.querySelectorAll('.module-lessons-list').forEach(l => l.style.display = 'none');
            
            if (!isCurrentlyOpen) {
                list.style.display = 'block';
            }
        });
    });
    
    // Update overall player progress bar
    updateProgressUI();
    
    // Auto-scroll to current active link in sidebar
    setTimeout(() => {
        const activeLink = outlineContainer.querySelector('.sidebar-lesson-link.active');
        if (activeLink) {
            activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, 150);
}

function updateProgressUI() {
    const pBar = document.querySelector('.course-progress-fill');
    const pText = document.querySelector('.course-progress-text');
    if (pBar && pText) {
        const progress = getCourseProgress('dimensionality-reduction');
        pBar.style.width = `${progress}%`;
        
        // Calculate remaining time
        const completedItems = JSON.parse(localStorage.getItem('completed_dimensionality-reduction') || '[]');
        let remainingMinutes = 0;
        courseData.modules.forEach(mod => {
            mod.lessons.forEach(les => {
                if (!completedItems.includes(les.id)) {
                    remainingMinutes += parseInt(les.time) || 10;
                }
            });
            if (!completedItems.includes(`quiz-${mod.id}`)) {
                remainingMinutes += 15; // standard estimate for module assessment
            }
        });
        
        const hours = Math.floor(remainingMinutes / 60);
        const mins = remainingMinutes % 60;
        const timeRemainingStr = hours > 0 ? `${hours}h ${mins}m remaining` : `${mins}m remaining`;
        
        pText.innerHTML = `${progress}% Completed <span style="float: right; color: var(--text-muted); font-size: 11px; font-weight: 500;">${timeRemainingStr}</span>`;
    }
}

// Render active lesson or quiz
function renderContent(contentArea) {
    const activeModule = courseData.modules[activeModuleIndex];
    
    if (isQuizActive) {
        renderQuizView(contentArea, activeModule);
    } else {
        renderLessonView(contentArea, activeModule);
    }
    
    // Math typesetting
    if (window.renderMathInElement) {
        window.renderMathInElement(contentArea, {
            delimiters: [
                {left: '$$', right: '$$', display: true},
                {left: '$', right: '$', display: false}
            ],
            throwOnError: false
        });
    }
}

// Metadata maps for PCA lessons (Module 2)
function getThinkQuestion(lessonId) {
    const questions = {
        'lesson-2-1': "If you had to draw a 3D sculpture on a flat sheet of paper, how would you decide which angle to draw it from?",
        'lesson-2-2': "Why is it that as you add more features to a model, it often starts performing worse instead of better?",
        'lesson-2-3': "If a feature in your dataset has the exact same value for every single sample, how much useful information does it carry?",
        'lesson-2-4': "If two features always increase and decrease in perfect sync, do you really need both of them to describe the data?",
        'lesson-2-5': "In linear algebra, an eigenvalue represents a scale factor. In PCA, what does it mean if an eigenvalue is close to zero?",
        'lesson-2-6': "If you rotate a sphere, every point moves. But if you rotate a cylinder, the points along the axis of rotation stay in line. How does this relate to eigenvectors?",
        'lesson-2-7': "Why are principal components always orthogonal (at 90 degrees) to each other? What would happen if they weren't?",
        'lesson-2-8': "Why is scaling the data (subtracting mean, dividing by standard deviation) the absolute first step before running PCA?",
        'lesson-2-9': "SVD works on any matrix, while Eigendecomposition only works on square matrices. Why does standard PCA rely on SVD in modern libraries like scikit-learn?",
        'lesson-2-10': "What is the difference between standardizing a feature's variance and removing the correlation between features?",
        'lesson-2-11': "How can we manually calculate PCA coordinates for a tiny 2D dataset using paper and pencil?",
        'lesson-2-12': "When training a model with PCA pre-processing, why must we call fit_transform on the train set but only transform on the test set?",
        'lesson-2-13': "What is the difference between a scree plot and a 2D scatter plot of principal components? What information does each convey?",
        'lesson-2-14': "How does facial recognition (Eigenfaces) compress an image from thousands of pixels to just a few coordinates?",
        'lesson-2-15': "What makes PCA the default preprocessing baseline in many tabular ML pipelines?",
        'lesson-2-16': "Under what circumstances will PCA fail to capture the true underlying patterns in your data?",
        'lesson-2-17': "What is the most common mistake made when using PCA, and why does it cause models to fail in production?",
        'lesson-2-18': "How would you explain PCA to a non-technical manager in under two minutes?",
        'lesson-2-19': "What are the three most critical takeaways you must remember about PCA?"
    };
    return questions[lessonId] || null;
}

function getReflectionPrompt(lessonId) {
    const reflections = {
        'lesson-2-1': "Take a moment to reflect: Why is PCA considered an unsupervised method rather than supervised? In what kind of situations might maximizing variance align with our machine learning goals, and when might it not?",
        'lesson-2-2': "Reflection: Why does adding more features make models overfit? How does dimensionality reduction help find the balance between model capacity and generalization?",
        'lesson-2-3': "Reflection: Think about variance as a proxy for information. Can you think of a scenario where a feature has high variance but represents pure, useless noise?",
        'lesson-2-4': "Reflection: Covariance matrices capture linear relationships. If two features are related non-linearly (e.g., $y = x^2$), will their covariance reflect this? What are the implications for PCA?",
        'lesson-2-5': "Reflection: If the sum of all eigenvalues equals the total variance of the features, how does this support the idea that eigendecomposition splits the data cloud into independent channels?",
        'lesson-2-6': "Reflection: Geometrically, an eigenvector represents a direction that is purely stretched or shrunk by a transformation. Why is it important that these vectors are orthogonal?",
        'lesson-2-7': "Reflection: How does a principal component differ from a standard feature? Why does creating uncorrelated axes help linear models perform better?",
        'lesson-2-8': "Reflection: Why is mean centering mathematically required before PCA? What happens if you skip it?",
        'lesson-2-9': "Reflection: Why is SVD more numerically stable than forming the covariance matrix and solving the characteristic equation?",
        'lesson-2-10': "Reflection: How does whitening change the shape of the data cloud? Why is this normalization useful for algorithms like neural networks?",
        'lesson-2-11': "Reflection: Trace the calculations we performed. How does the 1D projection score relate to the original coordinate values and the eigenvector?",
        'lesson-2-12': "Reflection: Why is fitting the scaler on the test set considered data leakage? What kind of real-world bugs would this introduce in production?",
        'lesson-2-13': "Reflection: Look at the scree plot. How do you determine the 'elbow' point? What are the trade-offs of retaining fewer components versus more?",
        'lesson-2-14': "Reflection: How does Eigenfaces represent faces? What are the limitations of using a linear projection system for complex, variable facial structures?",
        'lesson-2-15': "Reflection: What are the main benefits of PCA in terms of speed, memory, and model accuracy? When is it the right choice?",
        'lesson-2-16': "Reflection: Under what circumstances will PCA fail? How can you detect if the linearity assumption is violated in a real dataset?",
        'lesson-2-17': "Reflection: Why is skipping feature scaling the most common PCA error? How does scaling change the eigenvalues and components?",
        'lesson-2-18': "Reflection: How would you explain PCA to a business stakeholder who has no background in mathematics or machine learning?",
        'lesson-2-19': "Reflection: Summarize the main steps of PCA. How does it transition from raw data to a reduced-dimensional subspace?"
    };
    return reflections[lessonId] || null;
}

function getChallengeQuestion(lessonId) {
    const challenges = {
        'lesson-2-1': "Challenge: Try to mathematically explain why PC2 is constrained to be orthogonal to PC1. If it weren't orthogonal, would the components still be uncorrelated?",
        'lesson-2-2': "Challenge: Suppose you have a 10D dataset where all features are completely uncorrelated. What is the effect of running PCA on this dataset? Will you be able to reduce dimensionality without losing information?",
        'lesson-2-3': "Challenge: Prove that the sum of the variances of all features is equal to the sum of all eigenvalues. Why does this equality hold?",
        'lesson-2-4': "Challenge: If your covariance matrix has non-zero off-diagonal values, what does that imply about the geometry of the data cloud? What shape does it form?",
        'lesson-2-5': "Challenge: What is the significance of a zero eigenvalue in PCA? What does it tell us about the dimensionality of the subspace the data actually lies in?",
        'lesson-2-6': "Challenge: Prove that the eigenvectors of a symmetric matrix corresponding to distinct eigenvalues are always orthogonal. (Hint: Use the symmetry of the covariance matrix $\\Sigma^T = \\Sigma$).",
        'lesson-2-7': "Challenge: If we project data onto the eigenvectors of the covariance matrix, show that the covariance between the projected variables (principal component scores) is exactly zero.",
        'lesson-2-8': "Challenge: If you scale a feature by multiplying it by 10, how does that affect the covariance matrix, eigenvalues, and eigenvectors? Why is scaling critical?",
        'lesson-2-9': "Challenge: Compare the computational complexity of computing SVD directly on $X$ versus computing Eigendecomposition on the covariance matrix $X^T X$. Which is faster when features $d \\gg$ samples $n$?",
        'lesson-2-10': "Challenge: Derive the formula for the whitening transformation matrix $W_{\\text{white}} = \\Lambda^{-1/2} V^T$. Show that the covariance of the whitened data $Y = X_{\\text{centered}} W_{\\text{white}}^T$ is the identity matrix $I$.",
        'lesson-2-11': "Challenge: Work out the numerical projection for a new point $u = [4, 5]$ using the PC1 eigenvector $v_1 = [0.707, 0.707]^T$. Remember to center the point using the mean vector $[4.8, 5.8]$ first!",
        'lesson-2-12': "Challenge: Explain how we can use PCA in a pipeline with cross-validation. Should we fit PCA on the entire training fold, or should it be inside the cross-validation loop?",
        'lesson-2-13': "Challenge: Write a script to calculate the minimum number of components needed to preserve 95% of the variance in a dataset, without looking at the scree plot.",
        'lesson-2-14': "Challenge: What is the relationship between Eigenfaces and standard SVD? How do we reconstruct a face image using only the top 20 eigenfaces?",
        'lesson-2-15': "Challenge: Why does eliminating correlation help regression models like linear regression? (Hint: Think about multicollinearity and the variance of estimator coefficients).",
        'lesson-2-16': "Challenge: Suppose your data lies on a spiral manifold. Explain why standard linear PCA is unable to unroll this structure. What would the projection look like?",
        'lesson-2-17': "Challenge: What happens if your data contains severe outliers and you apply PCA? How will the first principal component orient itself, and why?",
        'lesson-2-18': "Challenge: How does PCA relate to the autoencoder architecture? If an autoencoder has linear activation functions, what subspace does its bottleneck layer learn?",
        'lesson-2-19': "Challenge: Write down the step-by-step mathematical derivation of PCA from scratch, from mean centering to SVD projection."
    };
    return challenges[lessonId] || null;
}

function getNextLessonPreview(lessonId) {
    const previews = {
        'lesson-2-1': "In the next lesson, we will explore why we need to reduce dimensions in the first place. You will discover the Curse of Dimensionality and how high-dimensional spaces can make data points behave in counterintuitive ways!",
        'lesson-2-2': "Next, we will break down the fundamental building blocks of PCA: Features, Dimensions, and Variance. You will learn how variance behaves as a proxy for information in unsupervised learning!",
        'lesson-2-3': "In the next lesson, we will transition from single-feature variance to pairwise relationships. You will discover the Covariance Matrix—the ultimate mathematical summary of redundancies in your dataset!",
        'lesson-2-4': "Next, we will unlock the secrets of the Covariance Matrix using Eigendecomposition. You will learn about Eigenvalues and how they measure the amount of 'energy' captured along each component!",
        'lesson-2-5': "In the next lesson, we will study Eigenvectors. You will learn how these special vectors define the directions of greatest spread in your data cloud!",
        'lesson-2-6': "Next, we will combine eigenvalues and eigenvectors to form Principal Components. You will learn how they are ranked and why they are mathematically guaranteed to be uncorrelated!",
        'lesson-2-7': "In the next lesson, we will compile everything we have learned into a step-by-step PCA Workflow. You will see how a raw dataset is standardized, decomposed, and projected!",
        'lesson-2-8': "Next, we will lift the hood and look at how PCA is actually computed in production libraries. You will discover Singular Value Decomposition (SVD) and why it outperforms standard Eigendecomposition!",
        'lesson-2-9': "In the next lesson, we will explore PCA Whitening—an advanced normalization technique that not only decorrelates features but also standardizes their variance. You will see how this prepares data for deep learning!",
        'lesson-2-10': "Next, we will work through a complete numerical example by hand. You will calculate means, covariance matrices, eigenvalues, and projections for a tiny dataset to build concrete intuition!",
        'lesson-2-11': "In the next lesson, we will implement PCA in Python. You will write code using scikit-learn, build ML pipelines, and learn how to avoid data leakage in production!",
        'lesson-2-12': "Next, we will dive into PCA Visualizations. You will learn how to plot scree charts and scatter plots to analyze projections and choose the optimal number of components!",
        'lesson-2-13': "In the next lesson, we will explore real-world applications of PCA. You will see how it is used in facial recognition (Eigenfaces), genomics, sensor data compression, and quantitative finance!",
        'lesson-2-14': "Next, we will summarize the key advantages of PCA, discussing why it is the default choice for feature reduction in many tabular machine learning pipelines!",
        'lesson-2-15': "In the next lesson, we will study the limitations of PCA. You will learn when PCA will fail silently and why non-linear structures require different methods!",
        'lesson-2-16': "Next, we will examine common mistakes practitioners make when applying PCA, such as skipping standardization or fitting on the test set, and how to avoid them!",
        'lesson-2-17': "In the next lesson, we will prepare you for interviews. You will review common interview questions and learn how to explain PCA to both technical and non-technical audiences!",
        'lesson-2-18': "Next, we will wrap up the module with a quick revision. You will review the core takeaways and test your knowledge before moving on to the next dimensionality reduction technique: t-SNE!",
        'lesson-2-19': "Congratulations! You have completed the PCA module. In the next module, we will explore t-SNE, a powerful non-linear dimensionality reduction technique designed to visualize complex clusters in high-dimensional spaces!"
    };
    return previews[lessonId] || null;
}

// Premium content post-processor for visual elements and structured learning flow
function renderLessonContent(lesson) {
    if (!lesson.content) return '';
    
    // Dynamically inject visualizations from mapper registry
    const customVisual = getVisualization(lesson.id);
    if (customVisual) {
        lesson.image = customVisual.image;
        lesson.imageTitle = customVisual.imageTitle;
        lesson.imageAlt = customVisual.imageAlt;
        lesson.imageCaption = customVisual.imageCaption;
    } else {
        lesson.image = null;
        lesson.imageTitle = null;
        lesson.imageAlt = null;
        lesson.imageCaption = null;
    }
    
    // Parse original content HTML in a browser container
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = lesson.content;
    
    // Normalize keys helper
    const normalizeKey = (str) => {
        return str.toLowerCase()
            .replace(/&amp;/g, 'and')
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    };
    
    const sections = {};
    let currentHeader = 'intro';
    sections[currentHeader] = [];
    
    Array.from(tempDiv.children).forEach(child => {
        if (child.tagName === 'H3') {
            currentHeader = normalizeKey(child.textContent);
            sections[currentHeader] = [];
        } else {
            sections[currentHeader].push(child.outerHTML);
        }
    });
    
    // Helper to identify if text is a placeholder or default message
    const isPlaceholder = (text) => {
        if (!text) return true;
        const cleaned = text.replace(/<[^>]*>/g, '').trim().toLowerCase();
        if (!cleaned) return true;
        if (cleaned.includes('coming soon') || 
            cleaned.includes('not applicable') || 
            cleaned.includes('no code') || 
            cleaned.includes('no implementation') || 
            cleaned.includes('placeholder') || 
            /^standard\s+[\w\s-]+\s+details\s+for/i.test(cleaned)) {
            return true;
        }
        return false;
    };

    // Helper to check if a header exists
    const hasHeader = (keys) => {
        return keys.some(key => {
            const normKey = normalizeKey(key);
            if (!sections[normKey] || sections[normKey].length === 0) return false;
            const combinedText = sections[normKey].join(' ');
            return !isPlaceholder(combinedText);
        });
    };
    
    // Helper to get combined content of headers
    const getContent = (keys) => {
        for (const key of keys) {
            const normKey = normalizeKey(key);
            if (sections[normKey] && sections[normKey].length > 0) {
                const combined = sections[normKey].join('\n');
                if (!isPlaceholder(combined)) {
                    return combined;
                }
            }
        }
        return '';
    };
    
    // Helper to clean visual containers in HTML
    const processVisuals = (html) => {
        const visualContainerRegex = /<div class="visual-container">[\s\S]*?<\/div>\s*<\/div>/g;
        if (!html.match(visualContainerRegex)) return html;
        
        if (lesson.image) {
            const isSvg = lesson.image.trim().startsWith('<svg');
            const visualMedia = isSvg 
                ? lesson.image 
                : `<img src="../../assets/images/${lesson.image}" alt="${lesson.imageAlt || lesson.imageTitle}" class="visual-img" loading="lazy" style="width: 100%; height: auto; border-radius: var(--border-radius-sm); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">`;

            const dynamicVisual = `
            <div class="visual-container" style="margin: 24px 0;">
                <span class="visual-title" style="font-size: 13.5px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">${lesson.imageTitle || 'Visualization'}</span>
                <div class="visual-img-wrapper" style="width: 100%; max-width: 550px;">
                    ${visualMedia}
                </div>
                <p class="visual-caption" style="font-size: 12.5px; color: var(--text-muted); margin-top: 12px; width: 100%; max-width: 550px; text-align: left; line-height: 1.5; font-style: italic; border-left: 2px solid var(--primary); padding-left: 12px; background: rgba(124, 58, 237, 0.02); padding: 8px 12px; border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0; margin-bottom: 0;">
                    ${lesson.imageCaption || ''}
                </p>
            </div>`;
            return html.replace(visualContainerRegex, dynamicVisual);
        } else {
            return html.replace(visualContainerRegex, '');
        }
    };
    
    // Build learning journey parts
    const introContent = getContent(['intro']);
    
    // 1. Goal (Objectives)
    const goalHTML = `
    <div class="learning-goal-section" style="margin-bottom: 28px; padding-left: 16px; border-left: 2px solid var(--primary);">
        <h4 style="font-family: var(--font-heading); font-size: 14px; font-weight: 700; color: var(--primary); margin: 0 0 6px 0; text-transform: uppercase; letter-spacing: 0.5px;">Learning Goal</h4>
        <div style="font-size: 14.5px; color: var(--text-primary); line-height: 1.5; font-weight: 500;">${lesson.objectives}</div>
    </div>`;
    
    // 2. Think Before Learning
    const thinkQuestion = getThinkQuestion(lesson.id);
    const thinkHTML = thinkQuestion ? `
    <div class="think-card" style="background: rgba(245, 158, 11, 0.015); border: 1px solid rgba(245, 158, 11, 0.1); padding: 18px; border-radius: var(--border-radius-sm); margin-bottom: 28px;">
        <div style="font-family: var(--font-heading); font-weight: 700; color: #d97706; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Think Before Learning</div>
        <p style="margin: 0; font-size: 14.2px; color: var(--text-primary); font-style: italic; line-height: 1.5;">
            ${thinkQuestion}
        </p>
    </div>` : '';
    
    // 3. Real-world Problem
    const problemHTML = hasHeader(['why this topic matters', 'why it matters', 'why this matters']) ? `
    <div class="problem-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Real-world Problem
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['why this topic matters', 'why it matters', 'why this matters'])}
        </div>
    </div>` : '';
    
    // 4. Intuition
    const hasIntuition = hasHeader(['beginner friendly explanation', 'beginner explanation', 'real life analogy']);
    const intuitionHTML = hasIntuition ? `
    <div class="intuition-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Intuition
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['beginner friendly explanation', 'beginner explanation'])}
            ${hasHeader(['real life analogy']) ? `
            <div class="analogy-box" style="margin-top: 16px; padding: 14px 18px; background: rgba(59, 130, 246, 0.015); border-left: 2px solid #3b82f6; border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0; font-size: 14px; line-height: 1.6;">
                <strong style="color: var(--text-primary); display: block; margin-bottom: 6px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Real-Life Analogy</strong>
                ${getContent(['real life analogy'])}
            </div>` : ''}
        </div>
    </div>` : '';
    
    // 5. Observe
    const processedVisuals = processVisuals(getContent(['architecture / diagram', 'architecture & visualizations', 'architecture visualizations', 'visualizations'])).trim();
    const visualExamples = getContent(['visual examples']).trim();
    
    const observeHTML = (processedVisuals || visualExamples) ? `
    <div class="observe-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Observe
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${processedVisuals}
            ${visualExamples}
        </div>
    </div>` : '';
    
    // 6. Theory
    const theoryHTML = hasHeader(['technical explanation']) ? `
    <div class="theory-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Theory
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['technical explanation'])}
        </div>
    </div>` : '';
    
    // 7. Mathematics
    const mathHTML = hasHeader(['mathematical concepts', 'mathematical explanation']) ? `
    <div class="math-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Mathematics
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['mathematical concepts', 'mathematical explanation'])}
        </div>
    </div>` : '';
    
    // 8. Workflow
    const workflowHTML = hasHeader(['workflow']) ? `
    <div class="workflow-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Workflow
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['workflow'])}
        </div>
    </div>` : '';
    
    // 9. Practical Implementation
    const hasImpl = hasHeader(['python code', 'python implementation', 'code explanation', 'output']);
    const implHTML = hasImpl ? `
    <div class="implementation-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Practical Implementation
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['python code', 'python implementation'])}
            ${hasHeader(['code explanation']) ? `
            <div style="margin-top: 16px; margin-bottom: 16px;">
                <strong style="color: var(--text-primary); font-size: 14px; display: block; margin-bottom: 6px;">Code Explanation</strong>
                ${getContent(['code explanation'])}
            </div>` : ''}
            ${hasHeader(['output']) ? `
            <div style="margin-top: 16px; margin-bottom: 16px;">
                <strong style="color: var(--text-primary); font-size: 14px; display: block; margin-bottom: 6px;">Expected Output</strong>
                ${getContent(['output'])}
            </div>` : ''}
        </div>
    </div>` : '';
    // 10. Reflection
    const reflectionPrompt = getReflectionPrompt(lesson.id);
    const reflectionHTML = reflectionPrompt ? `
    <div class="reflection-card" style="background: rgba(16, 185, 129, 0.015); border: 1px solid rgba(16, 185, 129, 0.1); padding: 18px; border-radius: var(--border-radius-sm); margin-bottom: 32px;">
        <div style="font-family: var(--font-heading); font-weight: 700; color: var(--success); font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Reflection</div>
        <p style="margin: 0; font-size: 14.2px; color: var(--text-primary); line-height: 1.6; font-style: italic;">
            ${reflectionPrompt}
        </p>
    </div>` : '';
    
    // 11. Real-world Applications
    const hasApps = hasHeader(['applications', 'advantages', 'limitations']);
    const appsHTML = hasApps ? `
    <div class="applications-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Applications
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['applications'])}
            ${hasHeader(['advantages']) ? `
            <div style="margin-top: 16px;">
                <strong style="color: var(--text-primary); font-size: 13.5px; display: block; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Key Advantages</strong>
                ${getContent(['advantages'])}
            </div>` : ''}
            ${hasHeader(['limitations']) ? `
            <div style="margin-top: 16px;">
                <strong style="color: var(--text-primary); font-size: 13.5px; display: block; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Limitations</strong>
                ${getContent(['limitations'])}
            </div>` : ''}
        </div>
    </div>` : '';
    
    // 12. Common Mistakes
    const mistakesHTML = hasHeader(['common mistakes']) ? `
    <div class="mistakes-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Common Mistakes
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['common mistakes'])}
        </div>
    </div>` : '';
    
    // 13. Interview Corner
    const interviewHTML = hasHeader(['interview questions', 'interview', 'interview corner']) ? `
    <div class="interview-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Interview Corner
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['interview questions', 'interview', 'interview corner'])}
        </div>
    </div>` : '';
    
    // 14. Challenge Yourself
    const challengeQuestion = getChallengeQuestion(lesson.id);
    const challengeHTML = challengeQuestion ? `
    <div class="challenge-card" style="background: rgba(99, 102, 241, 0.015); border: 1px dashed rgba(99, 102, 241, 0.15); padding: 18px; border-radius: var(--border-radius-sm); margin-bottom: 32px;">
        <div style="font-family: var(--font-heading); font-weight: 700; color: var(--primary); font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Challenge Yourself</div>
        <p style="margin: 0; font-size: 14.2px; color: var(--text-primary); line-height: 1.5; font-weight: 500;">
            ${challengeQuestion}
        </p>
    </div>` : '';

    // Summary / Key Takeaways
    const summaryHTML = hasHeader(['summary', 'key takeaways']) ? `
    <div class="summary-section" style="margin-bottom: 32px;">
        <h4 style="font-family: var(--font-heading); font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            Summary
        </h4>
        <div class="section-content" style="font-size: 14.5px; line-height: 1.6; color: var(--text-secondary);">
            ${getContent(['summary', 'key takeaways'])}
        </div>
    </div>` : '';

    // References
    const referencesHTML = hasHeader(['references']) ? `
    <div class="references-section" style="margin-bottom: 32px; font-size: 13px; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 16px;">
        <h5 style="font-family: var(--font-heading); font-size: 13px; font-weight: 700; color: var(--text-muted); margin-top: 0; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;">
            References
        </h5>
        <div class="section-content" style="line-height: 1.5;">
            ${getContent(['references'])}
        </div>
    </div>` : '';
    
    // 15. Next Lesson Preview
    const previewText = getNextLessonPreview(lesson.id);
    const previewHTML = previewText ? `
    <div class="next-preview-section" style="border-top: 1px solid var(--border-color); padding-top: 24px; margin-top: 40px;">
        <div style="font-family: var(--font-heading); font-weight: 700; color: var(--primary); font-size: 12.5px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Next Lesson Preview</div>
        <p style="margin: 0; font-size: 14.2px; color: var(--text-secondary); line-height: 1.5; font-style: italic;">
            ${previewText}
        </p>
    </div>` : '';
    
    // Construct final output
    return `
    ${introContent ? `<div style="font-size: 14.5px; line-height: 1.6; color: var(--text-muted); margin-bottom: 24px;">${introContent}</div>` : ''}
    ${goalHTML}
    ${thinkHTML}
    ${problemHTML}
    ${intuitionHTML}
    ${observeHTML}
    ${theoryHTML}
    ${mathHTML}
    ${workflowHTML}
    ${implHTML}
    ${reflectionHTML}
    ${appsHTML}
    ${mistakesHTML}
    ${summaryHTML}
    ${interviewHTML}
    ${challengeHTML}
    ${referencesHTML}
    ${previewHTML}
    `;
}

// Render Lesson View
function renderLessonView(container, activeModule) {
    const lesson = activeModule.lessons[activeLessonIndex];
    
    // Calculate Prev/Next routes
    let prevHash = '';
    let nextHash = '';
    
    if (activeLessonIndex > 0) {
        prevHash = `#${activeModule.id}-lesson-${activeLessonIndex - 1}`;
    } else if (activeModuleIndex > 0) {
        const prevMod = courseData.modules[activeModuleIndex - 1];
        prevHash = `#${prevMod.id}-quiz`;
    }
    
    if (activeLessonIndex < activeModule.lessons.length - 1) {
        nextHash = `#${activeModule.id}-lesson-${activeLessonIndex + 1}`;
    } else {
        nextHash = `#${activeModule.id}-quiz`;
    }
    
    const completedItems = JSON.parse(localStorage.getItem('completed_dimensionality-reduction') || '[]');
    const isCompleted = completedItems.includes(lesson.id);
    const bookmarked = isBookmarked('dimensionality-reduction', lesson.id);
    
    container.innerHTML = `
        <div class="lesson-container">
            <!-- Breadcrumbs -->
            <nav class="breadcrumb-nav" aria-label="Breadcrumb navigation" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div>
                    <a href="../../index.html">Home</a> &gt; 
                    <a href="../../learning-paths.html">Machine Learning</a> &gt; 
                    <a href="index.html">Dimensionality Reduction</a> &gt; 
                    <span class="active">${activeModule.title}</span>
                </div>
                <button id="toggleSidebarInline" class="btn btn-secondary sidebar-inline-toggle" style="padding: 6px 12px; font-size: 12px; display: flex; align-items: center; gap: 6px; margin: 0;" aria-label="Toggle curriculum outline">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    <span class="toggle-text">Outline</span>
                </button>
            </nav>
            
            <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-top: 16px; margin-bottom: 24px;">
                <div>
                    <h1 class="lesson-headline" style="margin-bottom: 8px;">${lesson.title}</h1>
                    <div style="display: flex; gap: 12px; align-items: center;">
                        <span class="lesson-timer-badge" style="margin-bottom: 0;">${lesson.time}</span>
                        <span class="lesson-difficulty-badge">${lesson.difficulty}</span>
                    </div>
                </div>
                <button id="bookmarkBtn" class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px; display: flex; align-items: center; gap: 8px;" aria-label="Bookmark lesson">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="${bookmarked ? 'var(--warning)' : 'none'}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span>${bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
            </div>
            
            <!-- Lesson Objectives and Prerequisites (No Bounding Boxes) -->
            <div class="lesson-meta-info" style="margin-bottom: 32px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); font-size: 13.5px; color: var(--text-muted); line-height: 1.5;">
                <p style="margin-bottom: 6px;"><strong style="color: var(--text-primary);">Learning Objectives:</strong> ${lesson.objectives}</p>
                <p style="margin-bottom: 0;"><strong style="color: var(--text-primary);">Prerequisites:</strong> ${lesson.prerequisites}</p>
            </div>
            
            <!-- Lesson Main Text Content -->
            <article class="lesson-article-body">
                ${renderLessonContent(lesson)}
            </article>

            <!-- Inline Mini Quiz Checker -->
            ${lesson.inlineQuiz ? `
                <section class="inline-quiz-card" style="margin-top: 48px; padding: 24px; background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--border-radius-md);">
                    <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="var(--primary)" stroke-width="2" fill="none"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                        <span>Quick Check Question</span>
                    </h3>
                    <p style="font-size: 14px; margin-bottom: 16px;">${lesson.inlineQuiz.question}</p>
                    <div class="options-list">
                        ${lesson.inlineQuiz.options.map((opt, optIdx) => `
                            <label class="quiz-option-label" for="inline-opt-${optIdx}">
                                <input type="radio" name="inline-${lesson.id}" id="inline-opt-${optIdx}" value="${optIdx}">
                                <span class="option-text">${opt}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div class="inline-feedback-box" style="margin-top: 16px; display: none; padding: 12px 16px; border-radius: var(--border-radius-sm);"></div>
                    <button id="checkInlineBtn" class="btn btn-primary" style="margin-top: 16px; padding: 8px 16px; font-size: 13px;">Check Answer</button>
                </section>
            ` : ''}
            
            <!-- Footer Actions -->
            <footer class="player-action-bar">
                ${prevHash ? `<a href="${prevHash}" class="btn btn-secondary">← Previous Lesson</a>` : `<a href="index.html" class="btn btn-secondary">← Back to Overview</a>`}
                
                <button id="completeBtn" class="btn btn-primary" ${lesson.inlineQuiz && !isCompleted ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                    ${isCompleted ? 'Next Activity →' : 'Mark as Completed & Continue'}
                </button>
            </footer>
        </div>
    `;
    
    // Bookmark Toggle listener
    const bBtn = container.querySelector('#bookmarkBtn');
    bBtn.addEventListener('click', () => {
        const added = toggleBookmark('dimensionality-reduction', lesson.id);
        const svg = bBtn.querySelector('svg');
        svg.setAttribute('fill', added ? 'var(--warning)' : 'none');
        bBtn.querySelector('span').textContent = added ? 'Bookmarked' : 'Bookmark';
    });

    // Inline Mini Quiz Validation
    if (lesson.inlineQuiz) {
        const checkBtn = container.querySelector('#checkInlineBtn');
        const feedback = container.querySelector('.inline-feedback-box');
        const completeBtn = container.querySelector('#completeBtn');
        
        // If already completed, disable checkBtn and show correct answers
        if (isCompleted) {
            checkBtn.setAttribute('disabled', 'true');
            checkBtn.style.opacity = '0.5';
            feedback.style.display = 'block';
            feedback.style.background = 'rgba(34, 197, 94, 0.08)';
            feedback.style.border = '1px solid var(--success)';
            feedback.innerHTML = `<strong>Correct!</strong> ${lesson.inlineQuiz.explanation}`;
            
            const correctRadio = container.querySelector(`#inline-opt-${lesson.inlineQuiz.answer}`);
            if (correctRadio) {
                correctRadio.checked = true;
                correctRadio.parentElement.classList.add('correct');
            }
        } else {
            checkBtn.addEventListener('click', () => {
                const selected = container.querySelector(`input[name="inline-${lesson.id}"]:checked`);
                if (!selected) {
                    feedback.style.display = 'block';
                    feedback.style.background = 'rgba(239, 68, 68, 0.08)';
                    feedback.style.border = '1px solid var(--danger)';
                    feedback.innerHTML = `Please select an option.`;
                    return;
                }
                
                const ansVal = parseInt(selected.value);
                feedback.style.display = 'block';
                
                // Clear state styling
                container.querySelectorAll('.quiz-option-label').forEach(lbl => {
                    lbl.classList.remove('correct', 'incorrect');
                });
                
                if (ansVal === lesson.inlineQuiz.answer) {
                    feedback.style.background = 'rgba(34, 197, 94, 0.08)';
                    feedback.style.border = '1px solid var(--success)';
                    feedback.innerHTML = `<strong>Correct!</strong> ${lesson.inlineQuiz.explanation}`;
                    selected.parentElement.classList.add('correct');
                    
                    // Enable next lesson button
                    completeBtn.removeAttribute('disabled');
                    completeBtn.style.opacity = '1';
                    completeBtn.style.cursor = 'pointer';
                    
                    // Auto mark completed in localStorage
                    markItemCompleted('dimensionality-reduction', lesson.id);
                    renderSidebar();
                } else {
                    feedback.style.background = 'rgba(239, 68, 68, 0.08)';
                    feedback.style.border = '1px solid var(--danger)';
                    feedback.innerHTML = `<strong>Incorrect.</strong> Try analyzing the formula again.`;
                    selected.parentElement.classList.add('incorrect');
                }
            });
        }
    }
    
    // Complete Lesson logic
    const completeBtn = container.querySelector('#completeBtn');
    completeBtn.addEventListener('click', () => {
        if (!isCompleted) {
            markItemCompleted('dimensionality-reduction', lesson.id);
        }
        window.location.hash = nextHash;
    });
}

// Render Quiz View
function renderQuizView(container, activeModule) {
    const quiz = activeModule.quiz;
    const completedItems = JSON.parse(localStorage.getItem('completed_dimensionality-reduction') || '[]');
    const isCompleted = completedItems.includes(`quiz-${activeModule.id}`);
    
    let nextHash = '';
    if (activeModuleIndex < courseData.modules.length - 1) {
        const nextMod = courseData.modules[activeModuleIndex + 1];
        nextHash = `#${nextMod.id}-lesson-0`;
    } else {
        nextHash = '#completion';
    }
    
    container.innerHTML = `
        <div class="quiz-container">
            <!-- Breadcrumbs -->
            <nav class="breadcrumb-nav" aria-label="Breadcrumb navigation" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div>
                    <a href="../../index.html">Home</a> &gt; 
                    <a href="../../learning-paths.html">Machine Learning</a> &gt; 
                    <a href="index.html">Dimensionality Reduction</a> &gt; 
                    <span class="active">Module ${activeModuleIndex + 1} Assessment</span>
                </div>
                <button id="toggleSidebarInline" class="btn btn-secondary sidebar-inline-toggle" style="padding: 6px 12px; font-size: 12px; display: flex; align-items: center; gap: 6px; margin: 0;" aria-label="Toggle curriculum outline">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    <span class="toggle-text">Outline</span>
                </button>
            </nav>
            
            <h1 class="lesson-headline" style="margin-top: 16px; margin-bottom: 8px;">${quiz.title}</h1>
            <p class="quiz-description">Complete the assessment correctly to unlock the next module.</p>
            
            <form id="quizForm" class="quiz-form">
                ${quiz.questions.map((q, idx) => `
                    <div class="quiz-question-card" id="card-${q.id}">
                        <h3 class="question-title">Q${idx + 1}: ${q.question}</h3>
                        <div class="options-list">
                            ${q.options.map((opt, optIdx) => `
                                <label class="quiz-option-label" for="opt-${q.id}-${optIdx}">
                                    <input type="radio" name="${q.id}" id="opt-${q.id}-${optIdx}" value="${optIdx}" ${isCompleted ? 'disabled' : ''}>
                                    <span class="option-text">${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                        <div class="quiz-explanation-box" style="display: none;">
                            <strong>Explanation:</strong> ${q.explanation}
                        </div>
                    </div>
                `).join('')}
                
                <div class="quiz-status-feedback"></div>
                
                <div class="player-action-bar">
                    <a href="#${activeModule.id}-lesson-${activeModule.lessons.length - 1}" class="btn btn-secondary">← Back to Lesson</a>
                    
                    ${isCompleted 
                        ? `<a href="${nextHash}" class="btn btn-primary">Continue to Next Module →</a>`
                        : `<button type="submit" class="btn btn-primary" id="submitQuizBtn">Submit Quiz</button>`
                    }
                </div>
            </form>
        </div>
    `;
    
    const form = container.querySelector('#quizForm');
    
    // If quiz is already completed, show explanations and mark correct inputs
    if (isCompleted) {
        quiz.questions.forEach(q => {
            const card = container.querySelector(`#card-${q.id}`);
            const explanation = card.querySelector('.quiz-explanation-box');
            explanation.style.display = 'block';
            
            const correctRadio = card.querySelector(`#opt-${q.id}-${q.answer}`);
            if (correctRadio) {
                correctRadio.checked = true;
                correctRadio.parentElement.classList.add('correct');
            }
        });
    } else {
        // Handle Form Submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let allAnswered = true;
            let score = 0;
            
            quiz.questions.forEach(q => {
                const selected = form.querySelector(`input[name="${q.id}"]:checked`);
                if (!selected) {
                    allAnswered = false;
                }
            });
            
            if (!allAnswered) {
                const feedback = container.querySelector('.quiz-status-feedback');
                feedback.innerHTML = `<p class="error-text">Please answer all questions before submitting.</p>`;
                return;
            }
            
            // Grade quiz questions
            quiz.questions.forEach(q => {
                const card = container.querySelector(`#card-${q.id}`);
                const selected = form.querySelector(`input[name="${q.id}"]:checked`);
                const answerIdx = parseInt(selected.value);
                
                const explanation = card.querySelector('.quiz-explanation-box');
                explanation.style.display = 'block';
                
                card.querySelectorAll(`input[name="${q.id}"]`).forEach(inp => inp.disabled = true);
                
                if (answerIdx === q.answer) {
                    score++;
                    selected.parentElement.classList.add('correct');
                } else {
                    selected.parentElement.classList.add('incorrect');
                    const correctLabel = card.querySelector(`#opt-${q.id}-${q.answer}`).parentElement;
                    correctLabel.classList.add('correct');
                }
            });
            
            const isPassing = score === quiz.questions.length;
            const feedback = container.querySelector('.quiz-status-feedback');
            
            if (isPassing) {
                feedback.innerHTML = `
                    <div class="quiz-score-card success">
                        <h3>Perfect Score! ${score}/${quiz.questions.length} Correct</h3>
                        <p>You have unlocked the next module.</p>
                    </div>
                `;
                
                markItemCompleted('dimensionality-reduction', `quiz-${activeModule.id}`);
                renderSidebar();
                
                const actionBtnContainer = form.querySelector('.player-action-bar');
                actionBtnContainer.innerHTML = `
                    <a href="#${activeModule.id}-lesson-${activeModule.lessons.length - 1}" class="btn btn-secondary">← Back to Lesson</a>
                    <a href="${nextHash}" class="btn btn-primary">Continue to Next Module →</a>
                `;
            } else {
                feedback.innerHTML = `
                    <div class="quiz-score-card error">
                        <h3>Score: ${score}/${quiz.questions.length} Correct</h3>
                        <p>Review the derivations and explanations above. You can retake the quiz after reviewing.</p>
                        <button type="button" class="btn btn-warning" id="retryQuizBtn" style="margin-top: 15px;">Retry Quiz</button>
                    </div>
                `;
                
                container.querySelector('#retryQuizBtn').addEventListener('click', () => {
                    renderContent(container); // Re-render clean quiz form
                });
            }
        });
    }
}

// Render Course Completion Certificate (No Emojis)
function renderCompletionView(container) {
    container.innerHTML = `
        <div class="certificate-view">
            <div class="certificate-border-decor"></div>
            <div class="certificate-seal">
                <svg viewBox="0 0 24 24" stroke-width="1.5" fill="none">
                    <circle cx="12" cy="8" r="7"/>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    <polygon points="12 4 13.09 6.26 15.5 6.27 13.5 7.8 14.18 10.02 12 8.5 9.82 10.02 10.5 7.8 8.5 6.27 10.91 6.26 12 4"/>
                </svg>
            </div>
            <h2 class="certificate-title">Certificate of Completion</h2>
            <div class="certificate-subtitle">Gradientts Learning Portal LMS</div>
            
            <div class="certificate-recipient">Karne Trinesh</div>
            
            <p class="certificate-text">
                This document certifies the successful completion of the coursework, assessments, and coding derivations for the machine learning track specialization:
                <br><br>
                <strong>Dimensionality Reduction</strong>
            </p>
            
            <div style="display: flex; gap: 16px; justify-content: center; margin-top: 30px;">
                <a href="../../dashboard.html" class="btn btn-primary">Go to Student Dashboard</a>
                <button id="resetCourseBtn" class="btn btn-secondary">Restart Course</button>
            </div>
        </div>
    `;
    
    const resetBtn = container.querySelector('#resetCourseBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to reset all progress and start over?")) {
                localStorage.removeItem('completed_dimensionality-reduction');
                localStorage.removeItem('badges_unlocked');
                window.location.hash = '';
                window.location.reload();
            }
        });
    }
    
    // Update sidebar course progress to 100%
    updateProgressUI();
}
