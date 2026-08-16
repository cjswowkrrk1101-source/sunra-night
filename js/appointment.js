// =======================
// BGM
// =======================

const bgm =
    document.getElementById("bgm");

const savedTime =
    sessionStorage.getItem("bgmTime");

let bgmStarted = false;

let ruleBook;
let ruleButton;

let rulePopup;
let rulePage1;
let rulePage2;

let prevRule;
let nextRule;

let closeRule;
let ruleOpen = false;


function positionDialog(){

    const dialog = document.getElementById("dialogBox");
    const touch = document.getElementById("touchText");

    // 화면에서 실제 위치
    const touchRect = touch.getBoundingClientRect();

    // 대화창과 안내문 사이 간격
    const gap = 28;

    // 화면 기준 위치 계산
    const top =
        touchRect.top - dialog.offsetHeight - gap;

    dialog.style.top = top + "px";

}

function typeText(text){

    typing = true;
    startTypingBgm();

    const dialogText =
        document.getElementById("dialogText");

    // 기존 글자 삭제
    dialogText.innerHTML = "";

    // 안내문 숨김
    document.getElementById("touchText").style.opacity = "0";

    let i = 0;

    function type(){

        dialogText.innerHTML =
            text.substring(0, i + 1).replace(/\n/g,"<br>");

        if(i > text.length - 1){

    typing = false;
    stopTypingBgm();

    // 질문이면 선택창 표시
    if(
        text.includes("순라 기록자입니까") ||
        text.includes("인지하고 있습니까")
    ){

        waitingChoice = true;

        resetChoice();

        choiceBox.classList.add("show");

    }

    // 규칙서 지급
    else if(text.includes("규칙서를 드리겠습니다")){

        document.getElementById("touchText").style.opacity="1";

        ruleBook.classList.add("show");

        ruleButton.classList.add("show");

    }

    // 일반 대사
    else{

        document.getElementById("touchText").style.opacity="1";

    }

    return;

}

        i++;

        setTimeout(type,70);

    }

    type();

}

function resetChoice(){

    choiceBox.classList.remove("show");

    // 클래스 제거
    yesBtn.classList.remove("forced");

    // 버튼 활성화
    yesBtn.disabled = false;
    noBtn.disabled = false;

    // 인라인 스타일 초기화
    yesBtn.style.opacity = "";
    noBtn.style.opacity = "";

    yesBtn.style.background = "";
    noBtn.style.background = "";

    yesBtn.style.color = "";
    noBtn.style.color = "";

    // 포커스 제거
    yesBtn.blur();
    noBtn.blur();

}

const scenes = [

`...
...`,

`???: 당신은... 
순라 기록자입니까...?`,

`???: 당신은 순라 도중 발생할지도 모르는
■■■한 사고에 대해 인지하고 있습니까...? `,

`???: 순라 기록자인 당신을 위해... 
규칙서를 드리겠습니다.`,

`???: 규칙서는 우측 상단의 버튼을 눌러 
언제든지 확인할 수 있습니다.`,

`???: 믿을 수 있는 것은...
오직 규칙서 뿐임을 명심하십시오. `

];

let currentScene = 0;
let typing = false;
let firstTouch = false;
let waitingChoice = false;

let choiceBox;
let yesBtn;
let noBtn;

window.addEventListener("load",()=>{

console.log("appointment load");

    document.getElementById("fade").style.opacity = "0";

    const dialog = document.getElementById("dialogBox");
    const touch = document.getElementById("touchText");
    const dialogText = document.getElementById("dialogText");
    choiceBox = document.getElementById("choiceBox");
    yesBtn = document.getElementById("yesBtn");
    noBtn = document.getElementById("noBtn");
    ruleBook = document.getElementById("ruleBook");
    ruleButton = document.getElementById("ruleButton");
    rulePopup = document.getElementById("rulePopup");
    rulePage1 = document.getElementById("rulePage1");
    rulePage2 = document.getElementById("rulePage2");
    prevRule = document.getElementById("prevRule");
    nextRule = document.getElementById("nextRule");
    closeRule = document.getElementById("closeRule");
   
    // 처음에는 대사창과 안내문 숨김
    dialog.classList.remove("show");

    touch.style.opacity = "0";

    positionDialog();

    document.addEventListener("click",()=>{

        console.log("화면 클릭");

        if(ruleOpen) return;

        // 타이핑 중에는 클릭 무시
        if(typing) return;

        // 선택 중에는 화면 클릭 무시
        if(waitingChoice) return;

        // -----------------
        // 첫 번째 터치
        // -----------------

        if(!firstTouch){

    firstTouch = true;


    // =========================
    // BGM 이어서 재생
    // =========================

    if(!bgmStarted){

        bgmStarted = true;

        if(bgm){

            if(savedTime !== null){

                bgm.currentTime =
                    parseFloat(savedTime);

            }

            bgm.play().catch(error => {

                console.log(
                    "임명 페이지 BGM 재생 실패:",
                    error
                );

            });

        }

    }


    // =========================
    // 기존 대사 시작
    // =========================

    dialog.classList.add("show");

    positionDialog();

    typeText(scenes[currentScene]);

    currentScene++;

    return;

}

    // -----------------
    // 다음 대사
    // -----------------

    if(currentScene < scenes.length){

    typeText(scenes[currentScene]);

    currentScene++;

    return;

}

// 모든 대사가 끝났으면
fadeOut("04_waiting.html");


    // -----------------
    // 마지막
    // -----------------

    // fadeOut("04_waiting.html");

});

yesBtn.addEventListener("click",()=>{

    waitingChoice = false;

    resetChoice();

    typeText(scenes[currentScene]);

    currentScene++;

});

noBtn.addEventListener("click",()=>{

    // 버튼 클릭 막기
    yesBtn.disabled = true;
    noBtn.disabled = true;

    // 예 버튼 빨갛게
    yesBtn.classList.add("forced");

    // 아니오 버튼 비활성 느낌
    noBtn.style.opacity = ".35";

    // =========================
    // 아니오 선택 시 진동
    // =========================

    if(navigator.vibrate){

        navigator.vibrate([
        150,
        50,
        150,
        50,
        300,
        70,
        500
        ]);

    }


    // 화면 글리치
    document.body.classList.add("glitch");

    setTimeout(()=>{

        document.body.classList.remove("glitch");

    },250);

    // 0.7초 후 자동 진행
    setTimeout(()=>{

        waitingChoice = false;

        resetChoice();

        // 버튼 원상복구
        yesBtn.disabled = false;
        noBtn.disabled = false;
        noBtn.style.opacity = "1";

        typeText(scenes[currentScene]);

        currentScene++;

    },700);

});

// =======================
// 규칙서 버튼
// =======================

ruleButton.addEventListener("click",(e)=>{

    e.stopPropagation();

    // 항상 첫 페이지부터
    rulePage1.style.display="block";
    rulePage2.style.display="none";

    prevRule.style.display="none";
    nextRule.style.display="block";

    closeRule.style.display="none";

    rulePopup.classList.add("show");

    ruleOpen = true;

});

nextRule.addEventListener("click",(e)=>{

    e.stopPropagation();

    rulePage1.style.display = "none";
    rulePage2.style.display = "block";

    nextRule.style.display = "none";

    prevRule.style.display = "block";   // ← 이 줄 추가

    closeRule.style.display = "block";

});

prevRule.addEventListener("click",(e)=>{

    e.stopPropagation();

    rulePage1.style.display = "block";
    rulePage2.style.display = "none";

    prevRule.style.display = "none";
    nextRule.style.display = "block";

    closeRule.style.display = "none";

});

closeRule.addEventListener("click",(e)=>{

    e.stopPropagation();

    rulePopup.classList.remove("show");

    ruleOpen = false;    
});

});

window.addEventListener("resize", positionDialog);

function fadeOut(url){

    // 현재 BGM 위치 저장
    if(bgm){

        sessionStorage.setItem(
            "bgmTime",
            bgm.currentTime
        );

    }

    const fade =
        document.getElementById("fade");

    fade.style.opacity = "1";

    setTimeout(()=>{

        window.location.href = url;

    },1200);

}