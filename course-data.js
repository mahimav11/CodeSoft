// course-data.js
const courses = {
    gold: {
        title: "Gold Investment",
        badge: "Popular",
        description: "Learn about digital gold, physical gold, and ETFs",
        duration: "4 hours",
        totalLessons: 12, // Changed from 'lessons' to 'totalLessons'
        difficulty: "Beginner",
        progress: 0,
        lessonList: [ // Changed from 'lessons' to 'lessonList'
            { 
                title: "Introduction to Gold Investment", 
                duration: "15 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=ABC123" // Sample URL
            },
            { 
                title: "Digital Gold vs Physical Gold", 
                duration: "20 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=DEF456" 
            },
            { 
                title: "Gold ETFs Explained", 
                duration: "25 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=GHI789"
            },
            { 
                title: "Risk Management in Gold Investment", 
                duration: "18 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=JKL012"
            }
        ]
    },
    stocks: {
        title: "Stock Market",
        badge: "Popular", 
        description: "Master equity investing and stock analysis",
        duration: "8 hours",
        totalLessons: 24, // Changed from 'lessons' to 'totalLessons'
        difficulty: "Intermediate",
        progress: 35,
        lessonList: [ // Changed from 'lessons' to 'lessonList'
            { 
                title: "Stock Market Basics", 
                duration: "20 min", 
                completed: true,
                youtubeUrl: "https://www.youtube.com/watch?v=MNO345"
            },
            { 
                title: "Fundamental Analysis", 
                duration: "30 min", 
                completed: true,
                youtubeUrl: "https://www.youtube.com/watch?v=PQR678"
            },
            { 
                title: "Technical Analysis", 
                duration: "25 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=STU901"
            }
        ]
    },
    "mutual-funds": {
        title: "Mutual Funds",
        badge: "",
        description: "Diversified portfolio investment strategies",
        duration: "5 hours", 
        totalLessons: 16, // Changed from 'lessons' to 'totalLessons'
        difficulty: "Beginner",
        progress: 60,
        lessonList: [ // Changed from 'lessons' to 'lessonList'
            { 
                title: "Understanding Mutual Funds", 
                duration: "22 min", 
                completed: true,
                youtubeUrl: "https://www.youtube.com/watch?v=VWX234"
            },
            { 
                title: "Types of Mutual Funds", 
                duration: "28 min", 
                completed: true,
                youtubeUrl: "https://www.youtube.com/watch?v=YZA567"
            },
            { 
                title: "Risk & Returns", 
                duration: "20 min", 
                completed: false,
                youtubeUrl: "https://www.youtube.com/watch?v=BCD890"
            }
        ]
    }
    // Add other courses with the same structure...
};