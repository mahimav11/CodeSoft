document.addEventListener('DOMContentLoaded', function() {
    // Get course ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');
    
    if (courseId && courses[courseId]) {
        loadCourse(courses[courseId]);
    } else {
        // Redirect if course not found
        window.location.href = 'index.html';
    }
});

function loadCourse(courseData) {
    // Update page title
    document.title = `${courseData.title} - Financial Learning`;
    
    // Update course header
    document.getElementById('course-title').textContent = courseData.title;
    
    // Update badge
    const badgeElement = document.getElementById('course-badge');
    if (courseData.badge) {
        badgeElement.textContent = courseData.badge;
        badgeElement.style.display = 'inline-block';
    } else {
        badgeElement.style.display = 'none';
    }
    
    // Update description
    document.getElementById('course-description').textContent = courseData.description;
    
    // Update meta information - FIXED: use totalLessons instead of lessons
    const metaHtml = `
        <span><i class="far fa-clock"></i> ${courseData.duration}</span>
        <span><i class="far fa-play-circle"></i> ${courseData.totalLessons} lessons</span>
        <span class="difficulty ${courseData.difficulty.toLowerCase()}">${courseData.difficulty}</span>
    `;
    document.getElementById('course-meta').innerHTML = metaHtml;
    
    // Update progress
    const progressFill = document.getElementById('course-progress');
    const progressText = document.getElementById('progress-text');
    
    // Reset and animate progress
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
    
    setTimeout(() => {
        progressFill.style.width = `${courseData.progress}%`;
        progressText.textContent = `${courseData.progress}%`;
    }, 500);
    
    // Load lessons - FIXED: pass lessonList instead of lessons
    loadLessons(courseData.lessonList);
}

function loadLessons(lessons) {
    const lessonsContainer = document.getElementById('lessons-list');
    
    if (!lessons || lessons.length === 0) {
        lessonsContainer.innerHTML = '<p class="no-lessons">No lessons available for this course yet.</p>';
        return;
    }
    
    let lessonsHtml = '';
    
    lessons.forEach((lesson, index) => {
        lessonsHtml += `
            <div class="lesson-item ${lesson.completed ? 'completed' : ''}">
                <div class="lesson-number">${index + 1}</div>
                <div class="lesson-content">
                    <h3>${lesson.title}</h3>
                    <span class="lesson-duration">${lesson.duration}</span>
                </div>
                <div class="lesson-action">
                    ${lesson.completed ? 
                        '<span class="completed-badge">Completed</span>' : 
                        `<button class="btn btn-primary start-lesson" data-youtube="${lesson.youtubeUrl}">Start Lesson</button>`
                    }
                </div>
            </div>
        `;
    });
    
    lessonsContainer.innerHTML = lessonsHtml;
    
    // Add event listeners to lesson buttons
    addLessonButtonListeners();
}

function addLessonButtonListeners() {
    document.querySelectorAll('.start-lesson').forEach(button => {
        button.addEventListener('click', function() {
            const youtubeUrl = this.getAttribute('data-youtube');
            
            if (youtubeUrl && youtubeUrl.includes('youtube.com')) {
                // Open YouTube video in new tab
                window.open(youtubeUrl, '_blank');
                
                // Mark as completed and update UI
                const lessonItem = this.closest('.lesson-item');
                lessonItem.classList.add('completed');
                
                const lessonAction = lessonItem.querySelector('.lesson-action');
                lessonAction.innerHTML = '<span class="completed-badge">Completed</span>';
                
                // Update course progress
                updateCourseProgress();
            } else {
                alert('Lesson video not available at the moment.');
            }
        });
    });
}

function updateCourseProgress() {
    // Calculate new progress based on completed lessons
    const totalLessons = document.querySelectorAll('.lesson-item').length;
    const completedLessons = document.querySelectorAll('.lesson-item.completed').length;
    const newProgress = Math.round((completedLessons / totalLessons) * 100);
    
    // Update progress bar
    const progressFill = document.getElementById('course-progress');
    const progressText = document.getElementById('progress-text');
    
    progressFill.style.width = `${newProgress}%`;
    progressText.textContent = `${newProgress}%`;
    
    // Save progress to localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');
    
    if (courseId) {
        const progressKey = `progress_${courseId}`;
        localStorage.setItem(progressKey, newProgress.toString());
    }
}

// Load saved progress when page loads
function loadSavedProgress() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');
    
    if (courseId) {
        const progressKey = `progress_${courseId}`;
        const savedProgress = localStorage.getItem(progressKey);
        
        if (savedProgress) {
            // You can use this to override the initial progress if needed
            console.log('Saved progress:', savedProgress + '%');
        }
    }
}

// Call this when the page loads
loadSavedProgress();