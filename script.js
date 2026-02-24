const newsData = [
    {
        title: "초콜릿 매일 5개씩 먹으면 키가 10cm 자란다!",
        desc: "최근 누군가 직접 운영하는 이름 모를 개인 블로그에 '초콜릿 발육 촉진 효과'라는 글이 올라왔다. 해당 글에는 초콜릿의 카카오 성분이 뼈를 성장시키는 원리가 아주 상세하고 전문적인 과학적 근거와 함께 잘 설명되어 있으며, 100명의 어린이를 대상으로 한 실험 결과 그래프까지 깔끔하게 첨부되어 있다. 하지만 이 블로그 글의 작성자가 누구인지, 어느 소속인지 전혀 알 수 없고 연락처나 이메일도 적혀 있지 않았다.",
        isValid: false,
        flaws: ['source'],
        feedbackInfo: "구체적인 그래프와 설명(자료)이 관점을 잘 뒷받침하고 있지만,<br><br>가장 중요한 '작성자가 누구인지(출처)'가 불명확한 개인 블로그 글이므로 신뢰할 수 없습니다.<br><br><strong>(1번 위반)</strong>"
    },
    {
        title: "우리 동네 초등학교 앞 횡단보도, 스마트 신호등 설치로 안전해진다",
        desc: "OO시청 교통안전과에서 23일 발표한 공식 보도자료에 따르면, 다음 달부터 초등학교 앞 횡단보도 10곳에 보행자를 자동 인식하는 스마트 신호등이 시범 설치될 예정이다. 이 시스템은 센서를 통해 횡단보도 주변에 어린이가 감지되면 자동으로 차량 신호를 적색으로 바꾸어 보행 시간을 충분히 확보해 준다. 시청 관계자는 최근 3년간의 교통사고 통계 자료를 제시하며, '스마트 신호등 도입 구역에서 어린이 교통사고 발생률이 매우 낮아질 것으로 기대된다'고 덧붙였다.",
        isValid: true,
        flaws: [],
        feedbackInfo: "시청의 공식 발표로 출처가 명확하고 (1번 충족),<br><br>학생들 안전에 중요한 가치 있는 내용이며 (2번 충족),<br><br>통계 자료로 관점을 잘 뒷받침하고 있습니다 (3번 충족)."
    },
    {
        title: "A초등학교 앞 문방구 떡볶이, 세계 최고의 맛으로 선정!",
        desc: "지역 주요 신문사인 OO일보는 A초등학교 앞 문방구에서 파는 떡볶이가 전 세계에서 가장 맛있는 음식 1위로 선정되었다고 공식 보도했다. 이 기사의 관점은 '우리 동네 떡볶이가 세계 최고'라는 것이다. 하지만 이 주장을 뒷받침하기 위해 제시된 자료는 단지 '오늘 떡볶이를 사 먹은 3학년 민수 학생이 맛있다고 엄지를 치켜세우는 사진 한 장'뿐이었다. 다른 객관적인 평가 자료나 전문 기관의 조사 결과는 전혀 없었다.",
        isValid: false,
        flaws: ['support'],
        feedbackInfo: "지역 신문사라는 명확한 출처가 있지만,<br><br>'세계 최고의 맛'이라는 엄청난 주장을 고작 '학생 1명의 사진'이라는 부실한 자료로 뒷받침하고 있어 타당하지 않습니다.<br><br><strong>(3번 위반)</strong>"
    },
    {
        title: "유명 연예인 김재석, 오늘 편의점에서 딸기 우유 구매해",
        desc: "전국에 방송되는 주요 9시 뉴스 프로그램에서 '인기 방송인 김재석 씨의 일상'에 대한 보도를 속보로 내보냈다. 앵커는 매우 심각하고 진지한 표정으로 '김재석 씨가 오늘 오후 3시경 리허설을 마치고 방송국 앞 편의점에 들러 딸기 우유 하나와 삼각김밥을 구매해 먹었다'라는 내용을 3분에 걸쳐 상세히 전했다. 편의점 CCTV 영상과 영수증 등 출처와 취재 자료도 매우 명확했다.",
        isValid: false,
        flaws: ['value'],
        feedbackInfo: "출처가 명확하고 자료도 확실하지만,<br><br>연예인이 편의점에서 간식을 샀다는 내용은 사회적으로 9시 뉴스에서 보도할 만큼 '가치 있고 중요한 뉴스'가 아닙니다.<br><br><strong>(2번 위반)</strong>"
    },
    {
        title: "봄철 미세먼지 증가, 호흡기 건강 주의보",
        desc: "질병관리청이 매주 발표하는 국민건강통계자료에 따르면, 최근 1주일간 수도권 미세먼지 농도가 평균 '매우 나쁨' 수준을 지속적으로 기록하면서 호흡기 질환으로 병원 응급실을 찾은 환자가 전월 같은 기간 대비 22.5% 증가한 것으로 나타났다. 보건 당국은 구체적인 일별 오염도 그래프를 함께 공개하며, 호흡기가 약한 시민들은 외출을 가급적 자제하고 불가피한 외출 시에는 반드시 식약처 인증 마스크를 착용해 줄 것을 당부했다.",
        isValid: true,
        flaws: [],
        feedbackInfo: "질병관리청이라는 공식 출처가 존재하며 (1번 충족),<br><br>국민 건강이라는 중요한 가치를 다루고 있고 (2번 충족),<br><br>그래프와 통계라는 확실한 근거가 들어있는 (3번 충족)<br><br>매우 타당하고 훌륭한 뉴스입니다."
    },
    {
        title: "지구 온난화 극복, 자전거 타기 운동으로 해결하자!",
        desc: "권위 있는 환경 전문 잡지인 '그린 에코' 최신호에는 지구 온난화 문제를 해결하기 위해 시민들이 자전거 타기 운동에 동참해야 한다는 관점의 기사가 크게 실렸다. 그런데 정작 기사 본문 내용은 '최신형 전기 자전거의 배터리 성능이 얼마나 좋아졌는지', '어떤 브랜드의 자전거용 헬멧이 가장 가볍고 예쁜지' 등 특정 자전거 용품을 추천하고 광고하는 내용으로만 가득 차 있었다. 주요 관점인 환경 보호에 관한 설명은 전혀 찾아볼 수 없었다.",
        isValid: false,
        flaws: ['relation'],
        feedbackInfo: "출처도 명확하고 가치 있는 주제를 다루고 있지만,<br><br>시작할 때 제시한 뉴스의 관점(환경 보호)과 실제 내용(자전거 용품 광고)이 완전히 달라서 관련이 없습니다.<br><br><strong>(4번 위반)</strong>"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // 판결 기록 저장
let selectedGameData = [];

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const newsTitle = document.getElementById('news-title');
const newsDesc = document.getElementById('news-desc');
const currentQNum = document.getElementById('current-question-num');
const totalQNum = document.getElementById('total-questions');

const feedbackModal = document.getElementById('feedback-modal');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackChecks = document.getElementById('feedback-checks');
const feedbackDesc = document.getElementById('feedback-desc');

// 라디오 버튼 요소들 가져오기
const radioButtons = document.querySelectorAll('.check-item input[type="radio"]');

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('next-btn').addEventListener('click', nextQuestion);
document.getElementById('restart-btn').addEventListener('click', startGame);

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    userAnswers = [];

    // 전체 문제 중 랜덤하게 5문제를 뽑음
    selectedGameData = shuffleArray([...newsData]).slice(0, 5);
    totalQNum.textContent = selectedGameData.length;

    switchScreen(gameScreen);
    loadQuestion();
}

function switchScreen(screenElement) {
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    screenElement.classList.add('active');
}

function loadQuestion() {
    // 라디오 버튼 초기화
    radioButtons.forEach(rb => rb.checked = false);

    currentQNum.textContent = currentQuestionIndex + 1;
    const q = selectedGameData[currentQuestionIndex];
    newsTitle.textContent = q.title;
    newsDesc.textContent = q.desc;
}

// 최종 판결 버튼들 (true: 타당함, false: 타당하지 않음) 클릭 시 처리
function submitAnswer(userSaysValid) {
    const q = selectedGameData[currentQuestionIndex];

    // 선택한 결함 항목 라디오 버튼 수집
    const selectedRadio = document.querySelector('input[name="flaw"]:checked');
    const selectedFlaw = selectedRadio ? selectedRadio.value : null;

    if (!userSaysValid && !selectedFlaw) {
        alert("이 뉴스가 타당하지 않다고 생각한다면, 위 체크리스트에서 가장 의심스러운 이유를 한 가지 선택해 주세요.");
        return;
    }

    // 1차 판단: 최종 판결(타당/부당 여부)이 맞았는지?
    const isCorrectDecision = (userSaysValid === q.isValid);

    // 2차 판단: 타당하지 않은 뉴스일 때, 올바른 문제를 짚어냈는지?
    let foundCorrectFlaw = false;
    if (userSaysValid && q.isValid) {
        // 타당한 뉴스에 타당하다고 한 경우 완벽함 (체크는 무시)
        foundCorrectFlaw = true;
    } else if (!userSaysValid && !q.isValid) {
        // 가짜 뉴스에 대해 정답 목록 중 하나를 잘 선택한 경우
        if (q.flaws.includes(selectedFlaw)) {
            foundCorrectFlaw = true;
        }
    }

    // 최종 정답 인정
    const isTotallyCorrect = (isCorrectDecision && foundCorrectFlaw);

    if (isTotallyCorrect) score++;

    // 기록용 텍스트
    let flawText = "의심스러운 부분 없음";
    if (!userSaysValid && selectedRadio) {
        flawText = '"' + selectedRadio.nextElementSibling.nextElementSibling.textContent.substring(3).trim() + '" 지적';
    }

    userAnswers.push({
        title: q.title,
        isCorrect: isTotallyCorrect,
        decision: userSaysValid ? "타당함⭕" : "타당하지 않음❌",
        details: flawText
    });

    // ---- 피드백 모달 표시 영역 ----
    if (isTotallyCorrect) {
        feedbackIcon.textContent = "🎉";
        feedbackTitle.textContent = "날카로운 눈썰미! 정확합니다.";
        feedbackTitle.style.color = "var(--success-color)";
    } else {
        feedbackIcon.textContent = "😅";
        if (!isCorrectDecision) {
            feedbackTitle.textContent = "아쉽네요, 판결이 틀렸습니다!";
        } else {
            feedbackTitle.textContent = "판결은 맞았지만, 짚어낸 이유가 아쉽네요!";
        }
        feedbackTitle.style.color = "var(--danger-color)";
    }

    // 실제 뉴스의 문제점 리스트 출력
    feedbackChecks.innerHTML = "";
    if (q.isValid) {
        feedbackChecks.innerHTML = "<p>✅ <strong>이 뉴스는 4가지 기준을 모두 만족하는 훌륭한 뉴스였습니다.</strong></p>";
    } else {
        let flawsHtml = "<p>🚨 <strong>이 뉴스에서 발견된 진짜 문제점들은 다음과 같습니다:</strong></p>";
        if (q.flaws.includes('source')) flawsHtml += "<p>- [위반] 자료의 출처가 불명확함.</p>";
        if (q.flaws.includes('value')) flawsHtml += "<p>- [위반] 가치 있고 중요한 뉴스가 아님.</p>";
        if (q.flaws.includes('support')) flawsHtml += "<p>- [위반] 자료가 관점을 뒷받침하지 못함.</p>";
        if (q.flaws.includes('relation')) flawsHtml += "<p>- [위반] 관점과 보도 내용이 관련 없음.</p>";
        feedbackChecks.innerHTML = flawsHtml;
    }

    feedbackDesc.innerHTML = q.feedbackInfo;
    feedbackModal.classList.add('active');
}

function nextQuestion() {
    feedbackModal.classList.remove('active');
    currentQuestionIndex++;

    if (currentQuestionIndex < selectedGameData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    switchScreen(resultScreen);
    document.getElementById('final-score').textContent = score;
    const finalBadge = document.getElementById('final-badge');
    const finalLevel = document.getElementById('final-level');
    const finalMessage = document.getElementById('final-message');

    if (score === 5) {
        finalBadge.textContent = "👑";
        finalLevel.textContent = "마스터 판별사";
        finalMessage.textContent = "완벽해요! 어떤 뉴스도 4가지 기준으로 완벽하게 판별해 냈습니다.";
    } else if (score >= 3) {
        finalBadge.textContent = "🎖️";
        finalLevel.textContent = "우수 판별사";
        finalMessage.textContent = "훌륭합니다! 타당성을 판단하는 감각이 뛰어나네요.";
    } else {
        finalBadge.textContent = "🌱";
        finalLevel.textContent = "초보 판별사";
        finalMessage.textContent = "뉴스를 무조건 믿기보다 4가지 기준으로 꼼꼼히 따져보는 연습을 해보아요!";
    }

    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = "";
    userAnswers.forEach((ans, index) => {
        const li = document.createElement('li');
        li.style.borderLeftColor = ans.isCorrect ? "var(--success-color)" : "var(--danger-color)";
        li.innerHTML = `
            <strong>Q${index + 1}. ${ans.title}</strong>
            <span class="answer-text">나의 판결: <strong>${ans.decision}</strong> (${ans.details})</span>
        `;
        reviewList.appendChild(li);
    });
}
