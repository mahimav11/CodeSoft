// course-cards-loader.js
document.addEventListener('DOMContentLoaded', function() {
    loadCourseCards();
});

function loadCourseCards() {
    const container = document.getElementById('course-cards-container');
    
    if (!container) return;
    
    let cardsHtml = '';
    
    // Loop through all courses and generate cards
    Object.keys(courseCardsData).forEach(courseId => {
        const course = courseCardsData[courseId];
        cardsHtml += generateCourseCard(course, courseId);
    });
    
    container.innerHTML = cardsHtml;
    
    // Add event listeners to buttons
    addCardEventListeners();
}

function generateCourseCard(course, courseId) {
    const progress = getCourseProgress(courseId);
    
    return `
        <div class="course-card" data-course-id="${courseId}">
            <div class="course-card-inner">
                <!-- Front Side -->
                <div class="course-card-front">
                    <div class="course-card-header">
                        <span class="course-card-category">${course.category}</span>
                        <h3 class="course-card-title">${course.title}</h3>
                    </div>
                    
                    <div class="course-card-body">
                        <div class="learners-info">
                            <i class="fas fa-users"></i>
                            <span class="learners-count">${course.learners.toLocaleString()}</span> Learners already enrolled
                        </div>
                        
                        <div class="course-actions">
                            <button class="action-btn" data-action="like">
                                <i class="far fa-thumbs-up"></i>
                                <span class="action-count">33</span>
                            </button>
                            <button class="action-btn" data-action="share">
                                <i class="far fa-share-square"></i>
                                <span class="action-count">19</span>
                            </button>
                            <button class="action-btn not-interested" data-action="not-interested">
                                Not Interested
                            </button>
                        </div>
                        
                        <div class="course-meta-info">
                            <span class="duration">${course.duration}</span>
                            ${course.isCPD ? '<span class="cpd-badge">CPD Accredited</span>' : ''}
                        </div>
                        
                        ${progress > 0 ? `
                            <div class="course-progress">
                                <div class="progress-info">
                                    <span>Your Progress</span>
                                    <span>${progress}%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${progress}%"></div>
                                </div>
                            </div>
                        ` : ''}
                        
                        <button class="start-learning-btn" data-course="${courseId}">
                            <i class="fas fa-play-circle"></i>
                            ${progress > 0 ? 'Continue Learning' : 'Start Learning'}
                        </button>
                        
                        <p class="course-description">${course.description}</p>
                    </div>
                    
                    <div class="hover-indicator">
                        <i class="fas fa-eye"></i> Hover to see learning outcomes
                    </div>
                </div>
                
                <!-- Back Side - Learning Outcomes -->
                <div class="course-card-back">
                    <div class="learning-outcomes-header">
                        <h3>What You'll Learn</h3>
                        <p>Key outcomes from this course</p>
                    </div>
                    
                    <ul class="learning-outcomes-list">
                        ${course.learningOutcomes.map(outcome => `
                            <li class="learning-outcome-item">
                                <span class="outcome-icon">✓</span>
                                <span class="outcome-text">${outcome}</span>
                            </li>
                        `).join('')}
                    </ul>
                    
                    <button class="start-learning-btn outline" data-course="${courseId}" style="margin-top: 20px; background: transparent; border: 2px solid var(--white);">
                        <i class="fas fa-play-circle"></i>
                        Start Learning Now
                    </button>
                </div>
            </div>
            
            <!-- Mobile Toggle Button (hidden on desktop) -->
            <button class="mobile-outcomes-toggle" data-course="${courseId}">
                <i class="fas fa-graduation-cap"></i> View Learning Outcomes
            </button>
        </div>
    `;
}

// Helper function to get course progress
function getCourseProgress(courseId) {
    const progressKey = `progress_${courseId}`;
    return parseInt(localStorage.getItem(progressKey)) || 0;
}

function addCardEventListeners() {
    // ... existing event listeners ...
    
    // Mobile outcomes toggle
    document.querySelectorAll('.mobile-outcomes-toggle').forEach(button => {
        button.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            courseCard.classList.toggle('expanded');
            
            if (courseCard.classList.contains('expanded')) {
                this.innerHTML = '<i class="fas fa-times"></i> Hide Outcomes';
            } else {
                this.innerHTML = '<i class="fas fa-graduation-cap"></i> View Learning Outcomes';
            }
        });
    });
    
    // Back side start learning button
    document.querySelectorAll('.course-card-back .start-learning-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card flip
            const courseId = this.getAttribute('data-course');
            window.location.href = `course.html?course=${courseId}`;
        });
    });
}

function handleCardAction(action, courseId, button) {
    const countElement = button.querySelector('.action-count');
    
    switch(action) {
        case 'like':
            // Increment like count
            if (countElement) {
                let count = parseInt(countElement.textContent) || 0;
                count++;
                countElement.textContent = count;
                button.style.borderColor = 'var(--teal-green)';
                button.style.color = 'var(--teal-green)';
            }
            break;
            
        case 'share':
            // Simple share action
            if (countElement) {
                let count = parseInt(countElement.textContent) || 0;
                count++;
                countElement.textContent = count;
            }
            // You can integrate with actual share API here
            alert(`Sharing ${courseCardsData[courseId].title}`);
            break;
            
        case 'not-interested':
            // Hide the course card
            const courseCard = button.closest('.course-card');
            courseCard.style.opacity = '0.5';
            courseCard.style.pointerEvents = 'none';
            setTimeout(() => {
                courseCard.style.display = 'none';
            }, 300);
            break;
    }
    
    // Save action to localStorage
    saveUserAction(courseId, action);
}

function saveUserAction(courseId, action) {
    const userActions = JSON.parse(localStorage.getItem('userCourseActions') || '{}');
    
    if (!userActions[courseId]) {
        userActions[courseId] = [];
    }
    
    userActions[courseId].push({
        action: action,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('userCourseActions', JSON.stringify(userActions));
}