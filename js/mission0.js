// ===============================
// Mission 0
// ===============================

let introBlack;
let introText;

let dialogBox;
let dialogText;

let touchText;

let backButton;
let ruleButton;
let rulePopup;
let rulePage1;
let rulePage2;

let prevRule;
let nextRule;

let closeRule;

let missionTitle;
let missionPlace;

let introFinished = false;
let ruleOpen = false;
let missionTitleShown = false;
let missionTitleReady = false;

// ===============================
// bgm
// ===============================

const bgm = 
    document.getElementById("bgm");

const typingBgm =
    document.getElementById("typingBgm");


// ===============================
// 대사
// ===============================

const scenes = [

`결국...
내 차례가 되고 말았어...`,

`허무하게 죽고 싶지 않아...`,

`하지만...
내가 도망치면 다른 누군가가...`,

`...
...`,

`최대한 빠르게...
순라를 마치는 수밖에 없어...`,

`순라 장소에 도착하면
먼저 표식을 찾으라고 했지...`,

`표식을 찾아 야간 순라첩에
표식에 적힌 번호를 입력하자...`

];

function positionDialog(){

    const dialog =
        document.getElementById("dialogBox");

    const touch =
        document.getElementById("touchText");

    const touchRect =
        touch.getBoundingClientRect();

    const gap = 28;

    const top =
        touchRect.top - dialog.offsetHeight - gap;

    dialog.style.top = top + "px";

}

let currentScene = 0;
let typing = false;
let firstTouch = false;

let inputMode = false;
let answerSubmitted = false;
let numberInputShown = false;
let wrongAnswerCount = 0;

function typeText(text){

    typing = true;

    startTypingBgm();

    dialogText.innerHTML = "";

    touchText.style.opacity = "0";

    let i = 0;

    function type(){

        dialogText.innerHTML =
            text.substring(0,i+1).replace(/\n/g,"<br>");

        if(i >= text.length){

            typing = false;

            stopTypingBgm();

            touchText.style.opacity = "1";

            // 기존 5번째 대사가 끝나면 목표 표시
            if(currentScene === 5 && !missionTitleShown){

                missionTitleShown = true;

                setTimeout(()=>{

                    showMissionTitle();

                    missionTitleReady = true;

                },800);

            }

            if(currentScene === scenes.length &&
            !numberInputShown &&
            !answerSubmitted
            ){

    setTimeout(()=>{

        showNumberInput();

    },500);

}

            return;

        }

        i++;

        setTimeout(type,70);

    }

    type();

}

function showMissionTitle(){

    missionTitle.classList.add("show");

}

function showNumberInput(){

    inputMode = true;

    numberInputShown = true;

    numberInputBox.classList.add("show");

}

function showGlitchEffect(){

    const scene = document.getElementById("scene");

    console.log("GLITCH 실행");

    scene.classList.remove("glitch");

    void scene.offsetWidth;

    scene.classList.add("glitch");

    setTimeout(()=>{

        scene.classList.remove("glitch");

    },600);

}

function strongVibration(){

    if(navigator.vibrate){

        navigator.vibrate([
            250,
            60,
            250,
            60,
            350
        ]);

    }

}

function waitForTypingEnd(callback){

    const check = setInterval(()=>{

        if(!typing){

            clearInterval(check);

            callback();

        }

    },50);

}

function submitAnswer(){

    const answer = numberInput.value.trim();

    if(answer === ""){

        numberInput.focus();

        return;

    }

    // =========================
    // 정답
    // =========================

    if(answer === "1797"){

    answerSubmitted = true;

    inputMode = false;

    numberInputBox.classList.remove("show");

    numberInput.value = "";

    typeText("첫 번째 장소에 도착한 것 같다...");

    waitForTypingEnd(()=>{

    fadeOut("06_mission1.html");

    });

    return;
    }

    // =========================
    // 오답
    // =========================

    inputMode = false;

    numberInputBox.classList.remove("show");

    numberInput.value = "";

    wrongAnswerCount++;
    
    showGlitchEffect();

    strongVibration();

    typeText("아무래도 무언가 잘못된 것 같다...");

    waitForTypingEnd(()=>{

        showNumberInput();

    });

}

window.addEventListener("load",()=>{

    console.log("Mission0 Load");

    introBlack =
        document.getElementById("introBlack");

    introText =
        document.getElementById("introText");

    dialogBox =
        document.getElementById("dialogBox");

    dialogText =
        document.getElementById("dialogText");

    touchText =
        document.getElementById("touchText");

    missionTitle =
       document.getElementById("missionTitle");

    missionPlace =
        document.getElementById("missionPlace");

    numberInputBox =
        document.getElementById("numberInputBox");

    numberInput =
        document.getElementById("numberInput");

    inputButton =
        document.getElementById("inputButton");

        inputButton.onclick = function(e){

        e.stopPropagation();

        console.log("입력 버튼 클릭됨");
        console.log("현재 입력값:", numberInput.value);

        submitAnswer();

};

    backButton =
        document.getElementById("backButton");

    ruleButton =
        document.getElementById("ruleButton");
        
    rulePopup =
    document.getElementById("rulePopup");

    rulePage1 =
    document.getElementById("rulePage1");

    rulePage2 =
    document.getElementById("rulePage2");

    prevRule =
    document.getElementById("prevRule");

    nextRule =
    document.getElementById("nextRule");

    closeRule =
    document.getElementById("closeRule");    

    dialogBox.classList.remove("show");

    touchText.style.opacity = "0";

    missionTitle.style.opacity = "0";

    positionDialog();

    backButton.style.display = "block";

    ruleButton.classList.add("show");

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

document.addEventListener("click",()=>{

    console.log(
        "CLICK",
        "introFinished:", introFinished,
        "ruleOpen:", ruleOpen,
        "missionTitleShown:", missionTitleShown,
        "missionTitleReady:", missionTitleReady,
        "inputMode:", inputMode,
        "typing:", typing,
        "currentScene:", currentScene
    );

    if(!introFinished) return;

    if(ruleOpen) return;

    if(missionTitleShown && !missionTitleReady) return;

    if(inputMode) return;

    if(typing) return;

if(!firstTouch){

    firstTouch = true;


    // =========================
    // Mission 0 BGM 시작
    // =========================

    if(bgm){

        bgm.loop = true;
        bgm.volume = 1;

        bgm.play().catch(error => {

            console.log(
                "Mission0 BGM 재생 실패:",
                error
            );

        });

    }


    dialogBox.classList.add("show");

    positionDialog();

    typeText(scenes[currentScene]);

    currentScene++;

    return;

}

    if(currentScene < scenes.length){

        typeText(scenes[currentScene]);

        currentScene++;

        return;

    }

});
    
// ===============================
// Mission 0 Intro
// ===============================

(async()=>{

    const introLines = [

        "또다...",

        "이번에도...",

        "순라자가 사라졌다..."

    ];


    // =========================
    // 인트로 시작 전 잠시 대기
    // =========================

    await new Promise(
        r => setTimeout(r,800)
    );


    // =========================
    // 검은 화면
    // =========================

    introBlack.style.opacity = "1";

    introText.style.opacity = "1";

    introText.innerHTML = "";


    // =========================
    // 타이핑 BGM 시작
    // =========================

    if(typingBgm){

        typingBgm.loop = true;

        typingBgm.currentTime = 0;

        typingBgm.play().catch(error => {

            console.log(
                "타이핑 BGM 재생 실패:",
                error
            );

        });

    }


    // =========================
    // 세 줄 순서대로 타이핑
    // =========================

    for(
        let lineIndex = 0;
        lineIndex < introLines.length;
        lineIndex++
    ){

        const line =
            document.createElement("div");


        line.className =
            "introLine";


        introText.appendChild(line);


        const text =
            introLines[lineIndex];


        for(
            let i = 0;
            i < text.length;
            i++
        ){

            line.textContent +=
                text.charAt(i);


            await new Promise(
                r => setTimeout(r,90)
            );

        }


        // 다음 줄까지 잠시 대기

        if(
            lineIndex <
            introLines.length - 1
        ){

            await new Promise(
                r => setTimeout(r,500)
            );

        }

    }


    // =========================
    // 마지막 문장을 잠시 보여줌
    // =========================

    await new Promise(
        r => setTimeout(r,1000)
    );


    // =========================
    // 타이핑 BGM 종료
    // =========================

    if(typingBgm){

        typingBgm.pause();

        typingBgm.currentTime = 0;

    }


    // =========================
    // 검은 화면 페이드 아웃
    // =========================

    introBlack.style.transition =
        "opacity 1.5s ease";

    introBlack.style.opacity = "0";


    // =========================
    // 본편 시작
    // =========================

    setTimeout(()=>{

        introBlack.style.display =
            "none";


        introFinished = true;

        touchText.style.opacity = "1";

        positionDialog();

    },1500);

})();

window.addEventListener("resize", positionDialog);

});

function fadeOut(url){

    const fade = document.getElementById("fade");

    fade.style.opacity = "1";

    setTimeout(()=>{

        window.location.href = url;

    },1200);

}
