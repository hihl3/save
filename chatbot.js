// chatbot.js
document.addEventListener('DOMContentLoaded', () => {
    const bookRules = {
        'little-prince-app': [
            { keywords: ['안녕', '반가워', '이름', '누구'], response: '안녕! 나는 B612라는 작은 소행성에서 온 어린왕자야. 만나서 반가워!' },
            { keywords: ['장미', '꽃'], response: '내 별에는 정말 아름다운 장미꽃이 한 송이 있어. 가시가 4개나 있지만 아주 약한 아이란다. 내가 유리 덮개를 씌워주고 벌레도 잡아줬어.' },
            { keywords: ['여우', '길들', '비밀'], response: '지구에서 만난 여우가 내게 아주 중요한 비밀을 알려줬어. "가장 중요한 건 눈에 보이지 않는다"는 거였지. 내가 내 장미를 위해 들인 시간 때문에 내 장미가 그토록 소중해진 거래.' },
            { keywords: ['양', '그려', '상자'], response: '나한테 양을 한 마리 그려줄래? 나는 구멍이 세 개 뚫린 상자 그림이 제일 마음에 들어. 그 안에 내가 원하는 양이 자고 있거든!' },
            { keywords: ['바오밥', '나무'], response: '바오밥 나무는 어릴 때 뽑아내지 않으면 별을 온통 차지해버리고 말아. 심지어 별이 산산조각 날 수도 있어서 매일 아침 조심스럽게 뽑아줘야 해.' },
            { keywords: ['어디', '고향', '별', 'B612'], response: '내 고향은 B612라는 아주 작은 소행성이야. 의자를 조금만 뒤로 물려도 하루에 해지는 모습을 44번이나 볼 수 있을 정도로 작단다.' }
        ],
        'snow-white-app': [
            { keywords: ['안녕', '반가워', '이름'], response: '안녕! 나는 백설공주야. 숲 속 생활에 대해 이야기해 줄게.' },
            { keywords: ['사과', '독사과', '맛있어'], response: '사과는 정말 조심해야 해! 할머니가 주신 사과를 먹고 큰일 날 뻔했거든. 아주 깊은 잠에 빠졌었지.' },
            { keywords: ['난쟁이', '일곱', '친절해'], response: '일곱 난쟁이들은 정말 착하고 부지런해. 내가 숲 속에서 길을 잃고 무서워할 때 나를 따뜻하게 돌봐주었지.' },
            { keywords: ['거울', '왕비'], response: '새 왕비님은 마법의 거울에게 항상 세상에서 누가 제일 예쁜지 물어보셨어. 그게 모든 일의 시작이었단다.' },
            { keywords: ['왕자', '키스'], response: '이웃 나라의 멋진 왕자님이 입맞춤으로 나를 긴 잠에서 깨워주셨어. 우리는 지금 아주 행복하게 살고 있어.' }
        ],
        'peter-pan-app': [
            { keywords: ['안녕', '반가워', '이름'], response: '안녕! 나는 어른이 되지 않는 소년, 네버랜드의 피터팬이야!' },
            { keywords: ['날아', '어떻게', '하늘'], response: '요정 팅커벨의 반짝이는 가루를 맞고 가장 기분 좋은 생각만 떠올리면 하늘을 둥둥 날 수 있어!' },
            { keywords: ['후크', '선장', '무서워'], 단어: '후크 선장은 하나도 무섭지 않아! 똑딱거리는 시계를 삼킨 악어를 세상에서 제일 무서워하는 겁쟁이거든.' },
            { keywords: ['네버랜드', '웬디'], response: '네버랜드는 어른이 되지 않는 환상의 섬이야. 웬디는 매일 밤 우리에게 정말 재미있는 이야기를 많이 해줬어.' },
            { keywords: ['팅커벨', '요정'], response: '팅커벨은 작고 귀여운 내 요정 친구야. 질투가 좀 많긴 하지만, 나를 위해 목숨까지 걸 정도로 든든한 친구지.' }
        ],
        'mermaid-app': [
            { keywords: ['안녕', '반가워', '이름'], response: '안녕! 나는 바다 왕국의 인어공주야. 바다 밖 세상 이야기가 궁금하니?' },
            { keywords: ['왕자', '멋있어'], response: '폭풍우 속에서 왕자님을 구했을 때, 내 심장이 멈추는 줄 알았어. 정말 다정하고 멋지신 분이야.' },
            { keywords: ['마녀', '무서웠니', '목소리'], response: '바다 마녀는 정말 무서웠지만, 왕자님을 만나기 위해서라면 내 아름다운 목소리를 잃어도 괜찮다고 생각했어.' },
            { keywords: ['거품', '다리'], response: '비록 왕자님은 다른 분과 결혼했고 나는 물거품이 되었지만, 나는 왕자님의 행복을 매일매일 빌어주고 있단다.' },
            { keywords: ['바다', '물고기'], response: '바다 밑 세상은 정말 조용하고 아름다워. 하지만 나는 배들이 떠다니는 바다 위 세상이 더 좋았어.' }
        ],
        'alice-app': [
            { keywords: ['안녕', '반가워', '이름'], response: '안녕! 나는 앨리스야. 이상한 나라에서 겪은 재미있는 모험 이야기를 해줄게!' },
            { keywords: ['토끼', '하얀 토끼'], response: '조끼를 입고 시계를 보며 바쁘게 뛰어가는 하얀 토끼를 따라가다가 그만 깊은 토끼 굴에 빠지고 말았어!' },
            { keywords: ['다과회', '모자 장수', '어땠어'], response: '모자 장수와의 다과회는 정말 엉망진창이었어! 시계가 고장 났다며 자리를 계속 빙빙 돌면서 차만 마시고 있었지.' },
            { keywords: ['하트', '여왕', '재판'], response: '하트 여왕님은 조금만 화가 나도 "저 놈의 목을 쳐라!" 하고 외쳤어. 크로케 경기장에서는 플라밍고를 채로 썼다니까!' },
            { keywords: ['물약', '크기', '버섯'], response: '이상한 나라에서는 마법의 물약을 마시거나 신기한 버섯을 먹으면 몸이 집채만큼 커지기도 하고 쥐구멍에 들어갈 만큼 작아지기도 해.' }
        ]
    };

    // 공통 메뉴 응답 (모든 챗봇에서 동일하게 동작)
    function checkCommonQueries(text, appName) {
        const menuKeywords = ['메뉴', '추천', '뭐먹', '밥', '점심', '저녁'];
        if (menuKeywords.some(keyword => text.includes(keyword))) {
            const foods = [
                '바삭바삭한 돈까스', '달콤하고 부드러운 오므라이스', '치즈가 쭈욱 늘어나는 피자', 
                '새콤달콤 매콤한 떡볶이', '국물이 끝내주는 따끈한 우동', '짜장면과 바삭한 탕수육', 
                '맛있는 햄버거와 감자튀김', '고소한 카레라이스', '시원하고 달콤한 아이스크림'
            ];
            const randomFood = foods[Math.floor(Math.random() * foods.length)];
            let charName = "나";
            if(appName.includes('snow')) charName = "백설공주";
            if(appName.includes('peter')) charName = "피터팬";
            if(appName.includes('mermaid')) charName = "인어공주";
            if(appName.includes('alice')) charName = "앨리스";
            if(appName.includes('prince')) charName = "어린왕자";
            
            return `우리 ${charName}가 추천할게! 오늘은 ${randomFood} 어때? 정말 맛있을 거야. 그리고 홈페이지 메뉴 중에서는 [게임(퀴즈)] 메뉴를 강력히 추천해!`;
        }
        return null;
    }

    // Initialize all chat containers
    document.querySelectorAll('.app-container').forEach(app => {
        const appId = app.id;
        const chatBox = app.querySelector('.chat-box');
        // ID fallback for Little Prince
        const chatInput = app.querySelector('.chat-input') || app.querySelector('#chat-input');
        const sendBtn = app.querySelector('.send-btn') || app.querySelector('#send-btn');
        const quickBtns = app.querySelectorAll('.quick-btn');

        if (!chatBox || !chatInput || !sendBtn) return;

        const rules = bookRules[appId] || [];

        function addMessage(text, sender) {
            const msgDiv = document.createElement('div');
            msgDiv.classList.add('message', sender);
            msgDiv.textContent = text;
            chatBox.appendChild(msgDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        function getResponse(text) {
            const commonResp = checkCommonQueries(text, appId);
            if (commonResp) return commonResp;

            for (const rule of rules) {
                // Handle typo in rule definition (response vs 단어)
                const respText = rule.response || rule['단어']; 
                for (const keyword of rule.keywords) {
                    if (text.includes(keyword)) {
                        return respText;
                    }
                }
            }
            
            const defaultResponses = [
                '무슨 말인지 잘 모르겠어. 내 이야기 속에 나오는 내용이니?',
                '조금 더 자세히 말해줄래?',
                '그건 내가 처음 듣는 이야기야. 다른 걸 물어볼래?'
            ];
            return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        }

        function sendMessage() {
            const text = chatInput.value.trim();
            if (!text) return;

            addMessage(text, 'user');
            chatInput.value = '';
            
            const typingId = 'typing-' + Date.now();
            const typingDiv = document.createElement('div');
            typingDiv.classList.add('message', 'bot');
            typingDiv.id = typingId;
            typingDiv.textContent = '...답변을 생각 중...';
            chatBox.appendChild(typingDiv);
            chatBox.scrollTop = chatBox.scrollHeight;

            setTimeout(() => {
                const tDiv = document.getElementById(typingId);
                if(tDiv) tDiv.remove();
                const botResponse = getResponse(text);
                addMessage(botResponse, 'bot');
            }, 800);
        }

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                chatInput.value = btn.textContent;
                sendMessage();
            });
        });
    });
});
