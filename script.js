// ============================================
// QUIZ DATA - Organized by Categories
// ============================================
const quizDatabase = {
    // Technical Categories
    coding: [
        { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Markup"], answer: "Hyper Text Markup Language" },
        { question: "Which language is known as the backbone of web development?", options: ["Python", "JavaScript", "Java", "C++"], answer: "JavaScript" },
        { question: "What is the correct syntax to print in Python?", options: ["echo('Hello')", "print('Hello')", "console.log('Hello')", "printf('Hello')"], answer: "print('Hello')" },
        { question: "Which symbol is used for comments in JavaScript?", options: ["#", "//", "/* */", "Both // and /* */"], answer: "Both // and /* */" },
        { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
        { question: "Which company developed Java?", options: ["Microsoft", "Sun Microsystems", "Google", "Apple"], answer: "Sun Microsystems" },
        { question: "What is the file extension for Python files?", options: [".py", ".python", ".pt", ".pyt"], answer: ".py" },
        { question: "Which keyword is used to define a function in JavaScript?", options: ["func", "function", "def", "define"], answer: "function" },
        { question: "What is the output of 2 + '2' in JavaScript?", options: ["4", "22", "Error", "NaN"], answer: "22" },
        { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<h1>", "<heading>", "<head>"], answer: "<h1>" }
    ],
    
    dsa: [
        { question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], answer: "O(log n)" },
        { question: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Tree"], answer: "Stack" },
        { question: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
        { question: "What is the worst-case time complexity of Quick Sort?", options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"], answer: "O(n^2)" },
        { question: "Which traversal visits root node first?", options: ["Inorder", "Preorder", "Postorder", "Level order"], answer: "Preorder" },
        { question: "What is a complete binary tree?", options: ["All levels filled", "All levels filled except last", "Only root exists", "Has only left children"], answer: "All levels filled except last" },
        { question: "Which algorithm is used to find shortest path?", options: ["DFS", "BFS", "Dijkstra", "Prim's"], answer: "Dijkstra" },
        { question: "What is the space complexity of recursion?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], answer: "O(n)" },
        { question: "Which sorting algorithm is most efficient?", options: ["Bubble Sort", "Merge Sort", "Selection Sort", "Insertion Sort"], answer: "Merge Sort" },
        { question: "What is a hash collision?", options: ["Two keys map to same index", "Hash function fails", "Array overflow", "Key not found"], answer: "Two keys map to same index" }
    ],
    
    webdev: [
        { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Digital Object Model", "Document Oriented Model"], answer: "Document Object Model" },
        { question: "Which HTTP method is used to send data?", options: ["GET", "POST", "PUT", "DELETE"], answer: "POST" },
        { question: "What is React?", options: ["A database", "A JavaScript library", "A programming language", "A server"], answer: "A JavaScript library" },
        { question: "Which tag is used to link CSS?", options: ["<style>", "<link>", "<css>", "<script>"], answer: "<link>" },
        { question: "What is Node.js?", options: ["A framework", "A runtime environment", "A database", "A library"], answer: "A runtime environment" },
        { question: "Which property is used to change text color in CSS?", options: ["font-color", "text-color", "color", "text-style"], answer: "color" },
        { question: "What is Bootstrap?", options: ["A CSS framework", "A JavaScript library", "A database", "A server"], answer: "A CSS framework" },
        { question: "Which symbol is used for ID selector in CSS?", options: [".", "#", "*", "@"], answer: "#" },
        { question: "What is AJAX used for?", options: ["Styling", "Asynchronous requests", "Database queries", "Routing"], answer: "Asynchronous requests" },
        { question: "Which company created Angular?", options: ["Facebook", "Google", "Microsoft", "Amazon"], answer: "Google" }
    ],
    
    // AI/ML Categories
    ai: [
        { question: "What does AI stand for?", options: ["Artificial Intelligence", "Automated Intelligence", "Advanced Intelligence", "Applied Intelligence"], answer: "Artificial Intelligence" },
        { question: "Who is considered the father of AI?", options: ["Alan Turing", "John McCarthy", "Marvin Minsky", "Geoffrey Hinton"], answer: "John McCarthy" },
        { question: "What is a neural network inspired by?", options: ["Computers", "Human brain", "Algorithms", "Mathematics"], answer: "Human brain" },
        { question: "What is NLP?", options: ["Natural Language Processing", "Neural Language Programming", "Network Language Protocol", "New Learning Process"], answer: "Natural Language Processing" },
        { question: "Which AI can beat humans in chess?", options: ["AlphaGo", "Deep Blue", "Watson", "Siri"], answer: "Deep Blue" },
        { question: "What is computer vision?", options: ["AI that sees", "Screen resolution", "Graphics card", "Monitor quality"], answer: "AI that sees" },
        { question: "What is a chatbot?", options: ["A robot", "An AI conversation agent", "A game", "A browser"], answer: "An AI conversation agent" },
        { question: "What is reinforcement learning?", options: ["Learning by rewards", "Supervised learning", "Reading books", "Memorization"], answer: "Learning by rewards" },
        { question: "What is the Turing Test?", options: ["AI intelligence test", "Programming test", "Math test", "Speed test"], answer: "AI intelligence test" },
        { question: "What is deep learning?", options: ["Subset of ML", "Database", "Programming language", "Hardware"], answer: "Subset of ML" }
    ],
    
    ml: [
        { question: "What is supervised learning?", options: ["Learning with labeled data", "Learning without data", "Self-learning", "Random learning"], answer: "Learning with labeled data" },
        { question: "What is overfitting?", options: ["Model too complex", "Model too simple", "Perfect model", "No training"], answer: "Model too complex" },
        { question: "What is a training dataset?", options: ["Data to train model", "Test data", "Validation data", "Production data"], answer: "Data to train model" },
        { question: "What is regression used for?", options: ["Predicting continuous values", "Classification", "Clustering", "Sorting"], answer: "Predicting continuous values" },
        { question: "What is K-means?", options: ["Clustering algorithm", "Classification", "Regression", "Sorting"], answer: "Clustering algorithm" },
        { question: "What is a decision tree?", options: ["Tree-based model", "Neural network", "Linear model", "Database"], answer: "Tree-based model" },
        { question: "What is cross-validation?", options: ["Model evaluation technique", "Training method", "Data cleaning", "Feature selection"], answer: "Model evaluation technique" },
        { question: "What is a confusion matrix?", options: ["Performance metric", "Algorithm", "Dataset", "Model type"], answer: "Performance metric" },
        { question: "What is gradient descent?", options: ["Optimization algorithm", "Classification", "Clustering", "Data preprocessing"], answer: "Optimization algorithm" },
        { question: "What is feature engineering?", options: ["Creating new features", "Deleting data", "Training model", "Testing model"], answer: "Creating new features" }
    ],
    
    tools: [
        { question: "What is TensorFlow?", options: ["ML framework", "Database", "Programming language", "Operating system"], answer: "ML framework" },
        { question: "Which company developed TensorFlow?", options: ["Microsoft", "Google", "Facebook", "Amazon"], answer: "Google" },
        { question: "What is PyTorch?", options: ["ML library", "Web framework", "Database", "IDE"], answer: "ML library" },
        { question: "What is Jupyter Notebook?", options: ["Interactive coding environment", "Text editor", "Database", "Browser"], answer: "Interactive coding environment" },
        { question: "What is scikit-learn used for?", options: ["Machine learning", "Web development", "Game development", "Mobile apps"], answer: "Machine learning" },
        { question: "What is Keras?", options: ["High-level neural network API", "Database", "Server", "Browser"], answer: "High-level neural network API" },
        { question: "What is OpenCV used for?", options: ["Computer vision", "Web scraping", "Database management", "File handling"], answer: "Computer vision" },
        { question: "What is Pandas?", options: ["Data manipulation library", "Web framework", "Game engine", "Operating system"], answer: "Data manipulation library" },
        { question: "What is NumPy used for?", options: ["Numerical computing", "Web development", "Graphics", "Networking"], answer: "Numerical computing" },
        { question: "What is Matplotlib?", options: ["Plotting library", "ML framework", "Database", "Web server"], answer: "Plotting library" }
    ],
    
    // Non-Technical Categories
    movies: [
        { question: "Who directed Titanic?", options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Martin Scorsese"], answer: "James Cameron" },
        { question: "Which movie won the most Oscars?", options: ["Titanic", "Ben-Hur", "The Lord of the Rings", "All tied at 11"], answer: "All tied at 11" },
        { question: "Who played Iron Man?", options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"], answer: "Robert Downey Jr." },
        { question: "What is the highest-grossing film of all time?", options: ["Avengers: Endgame", "Avatar", "Titanic", "Star Wars"], answer: "Avatar" },
        { question: "Who directed Inception?", options: ["Quentin Tarantino", "Christopher Nolan", "Denis Villeneuve", "Ridley Scott"], answer: "Christopher Nolan" },
        { question: "Which movie features the quote 'I'll be back'?", options: ["Predator", "The Terminator", "Total Recall", "Commando"], answer: "The Terminator" },
        { question: "Who played Joker in The Dark Knight?", options: ["Jared Leto", "Joaquin Phoenix", "Heath Ledger", "Jack Nicholson"], answer: "Heath Ledger" },
        { question: "What year was the first Harry Potter movie released?", options: ["1999", "2000", "2001", "2002"], answer: "2001" },
        { question: "Which movie won Best Picture in 2020?", options: ["1917", "Joker", "Parasite", "Once Upon a Time"], answer: "Parasite" },
        { question: "Who composed the music for Star Wars?", options: ["Hans Zimmer", "John Williams", "Ennio Morricone", "Howard Shore"], answer: "John Williams" }
    ],
    
    fun: [
        { question: "What is the largest planet in our solar system?", options: ["Saturn", "Jupiter", "Neptune", "Uranus"], answer: "Jupiter" },
        { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
        { question: "What is the fastest land animal?", options: ["Lion", "Cheetah", "Leopard", "Tiger"], answer: "Cheetah" },
        { question: "How many colors are in a rainbow?", options: ["5", "6", "7", "8"], answer: "7" },
        { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: "Vatican City" },
        { question: "How many bones are in the human body?", options: ["206", "208", "210", "212"], answer: "206" },
        { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: "Pacific" },
        { question: "How many days are in a leap year?", options: ["364", "365", "366", "367"], answer: "366" },
        { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], answer: "Canberra" },
        { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: "6" }
    ],
    
    gk: [
        { question: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: "William Shakespeare" },
        { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Rome"], answer: "Paris" },
        { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], answer: "Leonardo da Vinci" },
        { question: "What is the largest country by area?", options: ["Canada", "China", "USA", "Russia"], answer: "Russia" },
        { question: "Who invented the telephone?", options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Benjamin Franklin"], answer: "Alexander Graham Bell" },
        { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], answer: "Yen" },
        { question: "How many players are in a football team?", options: ["10", "11", "12", "13"], answer: "11" },
        { question: "What is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: "Mount Everest" },
        { question: "Who was the first person on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], answer: "Neil Armstrong" },
        { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2" }
    ]
};

// Category names for display
const categoryNames = {
    coding: "Coding",
    dsa: "Data Structures & Algorithms",
    webdev: "Web Development",
    ai: "AI Basics",
    ml: "Machine Learning",
    tools: "AI Tools",
    movies: "Movies",
    fun: "Fun Facts",
    gk: "General Knowledge"
};

// Variables
let currentCategory = null;
let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = []; // Store user answers for each question

// DOM Elements
const categoryScreen = document.getElementById('categoryScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const categoryBtns = document.querySelectorAll('.category-btn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const restartBtn = document.getElementById('restartBtn');
const changeCategoryBtn = document.getElementById('changeCategoryBtn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const progressBar = document.getElementById('progressBar');
const questionNumber = document.getElementById('questionNumber');
const categoryBadge = document.getElementById('categoryBadge');
const scoreEl = document.getElementById('score');
const totalQuestionsEl = document.getElementById('totalQuestions');
const percentageEl = document.getElementById('percentage');

// Event Listeners - Category selection
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        startQuiz(category);
    });
});

nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', prevQuestion);
restartBtn.addEventListener('click', restartQuiz);
changeCategoryBtn.addEventListener('click', changeCategory);

// Start Quiz - Load questions for selected category
function startQuiz(category) {
    currentCategory = category;
    currentQuestions = quizDatabase[category];
    currentQuestion = 0;
    score = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    
    categoryScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    categoryBadge.textContent = categoryNames[category];
    
    loadQuestion();
}

// Load Question - Display current question
function loadQuestion() {
    selectedAnswer = userAnswers[currentQuestion];
    nextBtn.disabled = selectedAnswer === null;
    prevBtn.disabled = currentQuestion === 0;
    
    const question = currentQuestions[currentQuestion];
    questionEl.textContent = question.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${currentQuestions.length}`;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Load options
    optionsEl.innerHTML = '';
    question.options.forEach((option) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        
        // Restore previous selection if exists
        if (option === userAnswers[currentQuestion]) {
            button.classList.add('selected');
        }
        
        button.addEventListener('click', () => selectAnswer(option, button));
        optionsEl.appendChild(button);
    });
}

// Select Answer - Handle answer selection
function selectAnswer(selected, button) {
    // Remove previous selection
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Mark selected
    button.classList.add('selected');
    selectedAnswer = selected;
    userAnswers[currentQuestion] = selected;
    
    nextBtn.disabled = false;
}

// Next Question - Move to next question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < currentQuestions.length) {
        loadQuestion();
    } else {
        calculateScore();
        showResults();
    }
}

// Previous Question - Go back to previous question
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// Calculate Score - Calculate final score from all answers
function calculateScore() {
    score = 0;
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });
}

// Show Results - Display final score
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    scoreEl.textContent = score;
    totalQuestionsEl.textContent = totalQuestions;
    percentageEl.textContent = `${percentage}%`;
    
    const resultMessage = document.getElementById('resultMessage');
    
    if (percentage >= 80) {
        resultMessage.textContent = "🎉 Excellent! You're a quiz master!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "👍 Good job! Keep learning!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "😊 Not bad! Practice more!";
    } else {
        resultMessage.textContent = "📚 Keep studying! You'll do better next time!";
    }
}

// Restart Quiz - Restart with same category
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
}

// Change Category - Go back to category selection
function changeCategory() {
    resultScreen.classList.add('hidden');
    categoryScreen.classList.remove('hidden');
    currentCategory = null;
    currentQuestions = [];
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
}
