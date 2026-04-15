// Game State
let currentCategory = '';
let score = 0;
let questionNumber = 0;
let totalQuestions = 10;
let questions = [];

// Question Database
const questionBank = {
    general: [
        {
            question: "ما هي عاصمة مصر؟",
            answers: ["الإسكندرية", "القاهرة", "الجيزة", "الأقصر"],
            correct: 1
        },
        {
            question: "كم عدد ألوان قوس قزح؟",
            answers: ["5 ألوان", "6 ألوان", "7 ألوان", "8 ألوان"],
            correct: 2
        },
        {
            question: "ما هو الحيوان الذي يلقب بملك الغابة؟",
            answers: ["النمر", "الفيل", "الأسد", "الزرافة"],
            correct: 2
        },
        {
            question: "في أي قارة تقع مصر؟",
            answers: ["آسيا", "أفريقيا", "أوروبا", "أستراليا"],
            correct: 1
        },
        {
            question: "ما هو أكبر كوكب في المجموعة الشمسية؟",
            answers: ["المريخ", "زحل", "المشتري", "الزهرة"],
            correct: 2
        },
        {
            question: "كم عدد أيام الأسبوع؟",
            answers: ["5 أيام", "6 أيام", "7 أيام", "8 أيام"],
            correct: 2
        },
        {
            question: "ما هو اللون الذي ينتج عن خلط الأزرق والأصفر؟",
            answers: ["الأخضر", "البرتقالي", "الأرجواني", "البني"],
            correct: 0
        },
        {
            question: "ما هي العملة المستخدمة في مصر؟",
            answers: ["الدينار", "الريال", "الجنيه", "الدولار"],
            correct: 2
        },
        {
            question: "كم عدد أرجل العنكبوت؟",
            answers: ["6 أرجل", "8 أرجل", "10 أرجل", "12 رجل"],
            correct: 1
        },
        {
            question: "ما هو الشيء الذي كلما زاد نقص؟",
            answers: ["المال", "العمر", "الماء", "الطعام"],
            correct: 1
        }
    ],
    math: [
        {
            question: "ما ناتج 5 + 3؟",
            answers: ["6", "7", "8", "9"],
            correct: 2
        },
        {
            question: "ما ناتج 10 - 4؟",
            answers: ["5", "6", "7", "8"],
            correct: 1
        },
        {
            question: "ما ناتج 2 × 3؟",
            answers: ["5", "6", "7", "8"],
            correct: 1
        },
        {
            question: "أي عدد أكبر؟",
            answers: ["15", "25", "35", "45"],
            correct: 3
        },
        {
            question: "ما هو نصف العدد 10؟",
            answers: ["3", "4", "5", "6"],
            correct: 2
        },
        {
            question: "ما ناتج 7 + 6؟",
            answers: ["11", "12", "13", "14"],
            correct: 2
        },
        {
            question: "كم يساوي 3 × 3؟",
            answers: ["6", "8", "9", "12"],
            correct: 2
        },
        {
            question: "ما ناتج 15 - 7؟",
            answers: ["6", "7", "8", "9"],
            correct: 2
        },
        {
            question: "أي من هذه الأعداد زوجي؟",
            answers: ["3", "5", "8", "9"],
            correct: 2
        },
        {
            question: "ما هو الشكل الذي له 3 أضلاع؟",
            answers: ["المربع", "المثلث", "الدائرة", "المستطيل"],
            correct: 1
        }
    ],
    quran: [
        {
            question: "كم عدد سور القرآن الكريم؟",
            answers: ["110 سور", "112 سورة", "114 سورة", "116 سورة"],
            correct: 2
        },
        {
            question: "ما هي أول سورة في القرآن؟",
            answers: ["سورة البقرة", "سورة الفاتحة", "سورة الإخلاص", "سورة الناس"],
            correct: 1
        },
        {
            question: "ما هي أقصر سورة في القرآن؟",
            answers: ["سورة الكوثر", "سورة الإخلاص", "سورة الفاتحة", "سورة العصر"],
            correct: 0
        },
        {
            question: "في أي مدينة نزل القرآن؟",
            answers: ["المدينة", "مكة", "القدس", "الإسكندرية"],
            correct: 1
        },
        {
            question: "من هو النبي الذي كلمه الله مباشرة؟",
            answers: ["محمد ﷺ", "إبراهيم عليه السلام", "موسى عليه السلام", "عيسى عليه السلام"],
            correct: 2
        },
        {
            question: "ما هي السورة التي تعدل ثلث القرآن؟",
            answers: ["سورة الفاتحة", "سورة الإخلاص", "سورة الناس", "سورة الفلق"],
            correct: 1
        },
        {
            question: "كم عدد أجزاء القرآن؟",
            answers: ["20 جزء", "25 جزء", "30 جزء", "35 جزء"],
            correct: 2
        },
        {
            question: "ما هي longest سورة في القرآن؟",
            answers: ["سورة البقرة", "سورة آل عمران", "سورة النساء", "سورة المائدة"],
            correct: 0
        },
        {
            question: "من هو خاتم الأنبياء؟",
            answers: ["عيسى عليه السلام", "موسى عليه السلام", "إبراهيم عليه السلام", "محمد ﷺ"],
            correct: 3
        },
        {
            question: "ما هي السورة الأولى التي نزلت؟",
            answers: ["سورة الفاتحة", "سورة البقرة", "سورة العلق", "سورة المدثر"],
            correct: 2
        }
    ]
};

// Initialize Game
function selectCategory(category) {
    currentCategory = category;
    score = 0;
    questionNumber = 0;
    
    // Prepare questions
    if (category === 'mixed') {
        // Mix questions from all categories
        let allQuestions = [];
        allQuestions = allQuestions.concat(questionBank.general.map(q => ({...q, cat: 'general'})));
        allQuestions = allQuestions.concat(questionBank.math.map(q => ({...q, cat: 'math'})));
        allQuestions = allQuestions.concat(questionBank.quran.map(q => ({...q, cat: 'quran'})));
        
        // Shuffle and pick 10
        allQuestions.sort(() => Math.random() - 0.5);
        questions = allQuestions.slice(0, totalQuestions);
    } else {
        questions = questionBank[category].map(q => ({...q, cat: category}));
        questions.sort(() => Math.random() - 0.5);
    }
    
    // Switch to game screen
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    
    loadQuestion();
}

function loadQuestion() {
    if (questionNumber >= totalQuestions) {
        showResults();
        return;
    }
    
    const q = questions[questionNumber];
    document.getElementById('question-number').textContent = questionNumber + 1;
    document.getElementById('score').textContent = score * 10;
    
    // Set category badge
    const categoryNames = {
        'general': 'معلومات عامة',
        'math': 'رياضيات',
        'quran': 'قرآن كريم'
    };
    document.getElementById('current-category').textContent = categoryNames[q.cat];
    
    // Set question text
    document.getElementById('question-text').textContent = q.question;
    
    // Create answer buttons
    const container = document.getElementById('answers-container');
    container.innerHTML = '';
    
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index, btn);
        container.appendChild(btn);
    });
    
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';
}

function checkAnswer(selectedIndex, btn) {
    // Disable all buttons
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(b => b.disabled = true);
    
    const q = questions[questionNumber];
    const feedback = document.getElementById('feedback');
    
    if (selectedIndex === q.correct) {
        btn.classList.add('correct');
        feedback.textContent = '🎉 أحسنت! إجابة صحيحة';
        feedback.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        buttons[q.correct].classList.add('correct');
        feedback.textContent = '😅 إجابة خاطئة، الإجابة الصحيحة هي: ' + q.answers[q.correct];
        feedback.classList.add('wrong');
    }
    
    // Wait and go to next question
    setTimeout(() => {
        questionNumber++;
        loadQuestion();
    }, 2000);
}

function showResults() {
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');
    
    const finalScore = score * 10;
    document.getElementById('final-score').textContent = finalScore;
    
    // Set emoji and message based on score
    let emoji, title, message, stars;
    
    if (finalScore >= 90) {
        emoji = '🏆';
        title = 'ممتاز يا بطل!';
        message = 'أداء رائع! أنت عبقرية صغيرة! 🌟';
        stars = '⭐⭐⭐';
    } else if (finalScore >= 70) {
        emoji = '🎉';
        title = 'أحسنت يا بطل!';
        message = 'أداء جيد جداً! استمر في التعلم! 👏';
        stars = '⭐⭐';
    } else if (finalScore >= 50) {
        emoji = '😊';
        title = 'جيد!';
        message = 'أداء جيد، لكن يمكنك التحسن أكثر! 💪';
        stars = '⭐';
    } else {
        emoji = '📚';
        title = 'حاول مرة أخرى!';
        message = 'لا تيأس! الممارسة تصنع المعجزات! 🌈';
        stars = '';
    }
    
    document.getElementById('emoji-result').textContent = emoji;
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-message').textContent = message;
    document.getElementById('stars').textContent = stars;
}

function restartGame() {
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
}
