function animateCounter(elementId, finalValue, duration = 2000) {
    const element = document.getElementById(elementId);
    let start = 0;
    const increment = finalValue / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= finalValue) {
            element.textContent = finalValue + (elementId === 'success-count' ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (elementId === 'success-count' ? '%' : '+');
        }
    }, 16);
}

// Start animation when page loads
window.addEventListener('load', () => {
    animateCounter('topics-count', 10);
    animateCounter('lessons-count', 100);
    animateCounter('success-count', 95);
});

// Animate progress bars when they come into view
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 300);
            }
        });
    });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    animateProgressBars();
});