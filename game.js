document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // Star Catching Game Logic (Only for Little Prince)
    // ----------------------------------------------------------------
    const gameContainer = document.getElementById('game-container');
    const startScreen = document.getElementById('start-screen');
    const gameOverScreen = document.getElementById('game-over-screen');
    const startBtn = document.getElementById('start-game-btn');
    const restartBtn = document.getElementById('restart-game-btn');
    const scoreDisplay = document.getElementById('score');
    const timeDisplay = document.getElementById('time');
    const finalScoreDisplay = document.getElementById('final-score');

    let score = 0;
    let timeLeft = 30;
    let gameInterval;
    let spawnInterval;
    let isPlaying = false;

    const items = [
        { char: '⭐', points: 10, probability: 0.7 },
        { char: '🌟', points: 20, probability: 0.2 },
        { char: '🌹', points: 50, probability: 0.1 } 
    ];

    if(gameContainer && startBtn) {
        function startGame() {
            score = 0;
            timeLeft = 30;
            scoreDisplay.textContent = score;
            timeDisplay.textContent = timeLeft;
            startScreen.style.display = 'none';
            gameOverScreen.style.display = 'none';
            isPlaying = true;

            document.querySelectorAll('.falling-item').forEach(el => el.remove());
            gameInterval = setInterval(updateTime, 1000);
            spawnInterval = setInterval(spawnItem, 800);
        }

        function updateTime() {
            timeLeft--;
            timeDisplay.textContent = timeLeft;
            if (timeLeft <= 0) endGame();
        }

        function spawnItem() {
            if (!isPlaying) return;
            const itemObj = getRandomItem();
            const itemEl = document.createElement('div');
            itemEl.classList.add('falling-item');
            itemEl.textContent = itemObj.char;
            const xPos = Math.random() * (gameContainer.offsetWidth - 40);
            itemEl.style.left = `${xPos}px`;
            const duration = Math.random() * 3 + 2;
            itemEl.style.animationDuration = `${duration}s`;

            itemEl.addEventListener('mousedown', () => {
                if (!isPlaying) return;
                score += itemObj.points;
                scoreDisplay.textContent = score;
                itemEl.style.transition = 'all 0.1s';
                itemEl.style.transform = 'scale(1.5)';
                itemEl.style.opacity = '0';
                setTimeout(() => itemEl.remove(), 100);
            });
            itemEl.addEventListener('animationend', () => itemEl.remove());
            gameContainer.appendChild(itemEl);
        }

        function getRandomItem() {
            const rand = Math.random();
            let cumulativeProb = 0;
            for (const item of items) {
                cumulativeProb += item.probability;
                if (rand <= cumulativeProb) return item;
            }
            return items[0];
        }

        function endGame() {
            isPlaying = false;
            clearInterval(gameInterval);
            clearInterval(spawnInterval);
            finalScoreDisplay.textContent = score;
            gameOverScreen.style.display = 'flex';
            document.querySelectorAll('.falling-item').forEach(el => {
                el.style.pointerEvents = 'none';
                el.style.animationPlayState = 'paused';
            });
        }

        startBtn.addEventListener('click', startGame);
        restartBtn.addEventListener('click', startGame);
    }

    // Game Tab Switching
    const gameBtns = document.querySelectorAll('.game-btn');
    const subGameSections = document.querySelectorAll('.sub-game-section');
    gameBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            gameBtns.forEach(b => b.classList.remove('active'));
            subGameSections.forEach(s => s.classList.remove('active'));
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-game');
            const targetEl = document.getElementById(targetId);
            if(targetEl) targetEl.classList.add('active');
        });
    });

    // ----------------------------------------------------------------
    // Quiz Game Logic for All Books
    // ----------------------------------------------------------------
    const allQuizQuestions = {
        'little-prince-app': [
            { q: "어린왕자의 별 이름은 B612이다.", a: "O" },
            { q: "어린왕자는 코끼리를 삼킨 보아뱀을 모자라고 생각했다.", a: "X" }, 
            { q: "어린왕자의 별에는 장미꽃이 세 송이 있었다.", a: "X" }, 
            { q: "여우는 '가장 중요한 건 눈에 보이지 않는다'고 말했다.", a: "O" },
            { q: "바오밥 나무는 작고 예뻐서 별에 많이 심어야 한다.", a: "X" } 
        ],
        'snow-white-app': [
            { q: "새 왕비가 매일 질문을 던진 것은 마법의 구슬이다.", a: "X" }, 
            { q: "백설공주를 도와준 난쟁이는 총 일곱 명이다.", a: "O" },
            { q: "왕비는 사과장수 할머니로 변장했다.", a: "O" },
            { q: "백설공주는 마법의 물약을 먹고 쓰러졌다.", a: "X" }, 
            { q: "백설공주를 잠에서 깨운 것은 이웃 나라 왕자의 키스다.", a: "O" }
        ],
        'peter-pan-app': [
            { q: "피터팬이 사는 곳의 이름은 네버랜드이다.", a: "O" },
            { q: "하늘을 날기 위해서는 요정의 가루와 슬픈 생각이 필요하다.", a: "X" }, 
            { q: "후크 선장이 제일 무서워하는 것은 거미이다.", a: "X" }, 
            { q: "피터팬과 함께 다니는 작은 요정의 이름은 팅커벨이다.", a: "O" },
            { q: "웬디와 동생들은 네버랜드에 영원히 살기로 했다.", a: "X" } 
        ],
        'mermaid-app': [
            { q: "인어공주는 바다 왕국의 막내 공주이다.", a: "O" },
            { q: "인어공주가 바다 위로 처음 올라간 것은 15살 생일날이었다.", a: "O" },
            { q: "마녀에게 두 다리를 얻는 대신 준 것은 예쁜 머리카락이다.", a: "X" }, 
            { q: "인어공주가 구한 왕자님은 인어공주와 결혼했다.", a: "X" }, 
            { q: "인어공주는 바다에 뛰어들어 물거품이 되었다.", a: "O" }
        ],
        'alice-app': [
            { q: "앨리스가 따라간 동물의 이름은 까만 고양이다.", a: "X" }, 
            { q: "이상한 나라에서는 물약을 마시면 몸 크기가 변한다.", a: "O" },
            { q: "모자 장수와의 다과회에서는 항상 맛있는 커피만 마신다.", a: "X" }, 
            { q: "하트 여왕은 화가 나면 '저 놈의 목을 쳐라!'라고 소리친다.", a: "O" },
            { q: "이상한 나라의 모험은 모두 앨리스의 꿈이었다.", a: "O" }
        ]
    };

    document.querySelectorAll('.app-container').forEach(app => {
        const appId = app.id;
        const quizQuestions = allQuizQuestions[appId];
        if(!quizQuestions) return;

        const quizStartBtn = app.querySelector('.start-quiz-btn') || app.querySelector('#start-quiz-btn');
        const quizRestartBtn = app.querySelector('.restart-quiz-btn') || app.querySelector('#restart-quiz-btn');
        const quizStartScreen = app.querySelector('.quiz-start-screen') || app.querySelector('#quiz-start-screen');
        const quizPlayScreen = app.querySelector('.quiz-play-screen') || app.querySelector('#quiz-play-screen');
        const quizOverScreen = app.querySelector('.quiz-over-screen') || app.querySelector('#quiz-over-screen');
        
        const quizQuestionEl = app.querySelector('.quiz-question') || app.querySelector('#quiz-question');
        const quizProgressEl = app.querySelector('.quiz-progress') || app.querySelector('#quiz-progress');
        const quizFeedbackEl = app.querySelector('.quiz-feedback') || app.querySelector('#quiz-feedback');
        const quizScoreEl = app.querySelector('.quiz-score') || app.querySelector('#quiz-score');
        const quizFinalMessageEl = app.querySelector('.quiz-final-message') || app.querySelector('#quiz-final-message');
        const quizOptionBtns = app.querySelectorAll('.quiz-option-btn');

        if(!quizStartBtn) return;

        let currentQuestionIndex = 0;
        let quizScore = 0;
        let isAnswering = false;

        function startQuiz() {
            currentQuestionIndex = 0;
            quizScore = 0;
            quizStartScreen.style.display = 'none';
            quizOverScreen.style.display = 'none';
            quizPlayScreen.style.display = 'flex';
            showQuestion();
        }

        function showQuestion() {
            isAnswering = false;
            quizFeedbackEl.textContent = '';
            quizFeedbackEl.className = 'quiz-feedback';
            
            const q = quizQuestions[currentQuestionIndex];
            quizQuestionEl.textContent = q.q;
            quizProgressEl.textContent = `문제 ${currentQuestionIndex + 1}/${quizQuestions.length}`;
        }

        function handleAnswer(selectedAnswer) {
            if (isAnswering) return;
            isAnswering = true;

            const correctAnswer = quizQuestions[currentQuestionIndex].a;
            if (selectedAnswer === correctAnswer) {
                quizScore++;
                quizFeedbackEl.textContent = "정답입니다! 🌟";
                quizFeedbackEl.className = 'quiz-feedback correct';
            } else {
                quizFeedbackEl.textContent = "앗, 틀렸어요. 정답은 " + correctAnswer + "입니다!";
                quizFeedbackEl.className = 'quiz-feedback wrong';
            }

            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < quizQuestions.length) {
                    showQuestion();
                } else {
                    endQuiz();
                }
            }, 1500);
        }

        function endQuiz() {
            quizPlayScreen.style.display = 'none';
            quizOverScreen.style.display = 'flex';
            quizScoreEl.textContent = quizScore;
            
            if (quizScore === 5) {
                quizFinalMessageEl.textContent = "완벽해요! 동화 박사님이시네요!";
            } else if (quizScore >= 3) {
                quizFinalMessageEl.textContent = "참 잘했어요! 동화 이야기를 잘 알고 있네요.";
            } else {
                quizFinalMessageEl.textContent = "조금 아쉬워요. 스토리를 다시 한 번 읽어볼까요?";
            }
        }

        quizStartBtn.addEventListener('click', startQuiz);
        quizRestartBtn.addEventListener('click', startQuiz);
        
        quizOptionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                handleAnswer(btn.getAttribute('data-answer'));
            });
        });
    });
});
