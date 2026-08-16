// ===============================
// Mission 2
// ===============================


// ===============================
// DOM
// ===============================

let dialogBox;
let dialogText;

let touchText;

let backButton;
let ruleButton;

let missionBgm;
let missionIngBgm;

let missionBgmTransitioned = false;

let rulePopup;
let rulePage1;
let rulePage2;

let prevRule;
let nextRule;
let closeRule;

let missionTitle;

let choiceButtons;
let choiceButton1;
let choiceButton2;

let eyeGlitch;

let numberInputBox;
let numberInput;
let inputButton;


// ===============================
// 상태
// ===============================

let introFinished = false;

let ruleOpen = false;

let typing = false;
let typingTimer = null;
let firstTouch = false;

let currentScene = 0;

let inputMode = false;

let missionStage = 0;

let wrongAnswerCount = 0;

let postDollProgress = 0;

let dollMissionStarting = false;

let dollAnswerCorrect = false;

// ===============================
// 대사
// ===============================

const scenes = [

    `...
    ...`,

    `대숲바람길에 들어오고 나서부터
    자꾸만 묘한 시선이 느껴진다...`,

    `그냥 기분 탓일까...?`,

    `...!`,
    
    `대숲바람길에서 아이와 조우했다...`,

    `이럴 때는 어떻게 하라고 했더라...?`

];


// ===============================
// 미션 완료 후 대사
// ===============================

const dollScenes = [

    `인형에 단서가 있을지도 모른다...`

];


const escapeScenes = [

    `규칙서를 다시 살펴보자...`

];


const dollCorrectScenes = [

    `인형을 건네주자...
    아이는 조용히 어둠 속으로 사라졌다...`,

    `(인형은 다시 상자 안에 넣어두도록 하자...)`

];


const nextPlaceScenes = [

    `세 번째 순라장소는...
    영랑효공원 ■■...?`,

    `어째서인지...
    다음 순라 장소가 잘 보이지 않는다...`,

    `일단, 대숲바람길에서 벗어나도록 하자...`,

    `(표식을 찾아 야간 순라첩에
    표식에 적힌 번호를 입력하세요)`

];

// ===============================
// 미션2 기본 BGM
// ===============================

function startMission2Bgm(){

    if(!missionBgm){
        return;
    }

    missionBgm.loop = true;
    missionBgm.volume = 1;

    missionBgm.play().catch(
        error => {

            console.log(
                "Mission2 BGM 재생 실패:",
                error
            );

        }
    );

}

// ===============================
// 대화창 위치
// ===============================

function positionDialog(){

    const dialog =
        document.getElementById("dialogBox");

    const touch =
        document.getElementById("touchText");

    if(!dialog || !touch) return;


    const touchRect =
        touch.getBoundingClientRect();


    const gap = 28;


    const top =
        touchRect.top
        - dialog.offsetHeight
        - gap;


    dialog.style.top =
        top + "px";

}

function startMissionBgm(){

    if(!missionBgm){
        return;
    }

    missionBgm.loop = true;

    missionBgm.play().catch(error => {

        console.log(
            "Mission BGM 재생 실패:",
            error
        );

    });

}

// ===============================
// 대사 타이핑
// ===============================

function typeText(text, callback = null){

    // 이전 타이핑 타이머가 남아 있다면 취소
    if(typingTimer){
        clearTimeout(typingTimer);
        typingTimer = null;
    }

    typing = true;

    startTypingBgm();

    dialogText.innerHTML = "";

    touchText.style.opacity = "0";

    let i = 0;

    function type(){

        dialogText.innerHTML =
            text
                .substring(0, i + 1)
                .replace(/\n/g, "<br>");

        if(i >= text.length){

            typing = false;
                stopTypingBgm();
            typingTimer = null;

            touchText.style.opacity = "1";

            if(callback){
                callback();
            }

            return;
        }

        i++;

        typingTimer = setTimeout(type,70);

    }

    type();
}


// ===============================
// 미션 타이틀
// ===============================

function showMissionTitle(text){

    missionTitle.innerHTML = text;
    
    missionTitle.classList.remove("show");

    void missionTitle.offsetWidth;

    missionTitle.classList.add("show");

}


// ===============================
// 선택지 표시
// ===============================

function showChoiceButtons(){

    choiceButtons.classList.add("show");

}


function hideChoiceButtons(){

    choiceButtons.classList.remove("show");

}


// ===============================
// 눈 글리치
// ===============================

function showEyeGlitch(){

    eyeGlitch.classList.remove("show");

    void eyeGlitch.offsetWidth;

    eyeGlitch.classList.add("show");


    // =========================
    // 눈 BGM
    // =========================

    if(eyeBgm){

        eyeBgm.currentTime = 0;

        eyeBgm.play().catch(
            error => {

                console.log(
                    "Eye BGM 재생 실패:",
                    error
                );

            }
        );

    }


    strongVibration();

    setTimeout(()=>{

        eyeGlitch.classList.remove("show");

    },850);

}

// ===============================
// 숫자 입력창 표시
// ===============================

function showNumberInput(){

    inputMode = true;


    // =========================
    // 미션 단계에 따른 자리수
    // =========================

    if(missionStage === 1){

        numberInput.maxLength = 4;

        numberInput.placeholder =
            "_ _ _ _";

    }


    else if(missionStage === 2){

        numberInput.maxLength = 4;

        numberInput.placeholder =
            "_ _ _ _";

    }


    numberInputBox.classList.add("show");


    // 자동 키패드 방지
    // 사용자가 직접 입력창을 눌러야 키패드가 뜸

}


// ===============================
// 숫자 입력창 숨김
// ===============================

function hideNumberInput(){

    inputMode = false;

    numberInputBox.classList.remove("show");

    numberInput.value = "";

}


// ===============================
// 글리치
// ===============================

function showGlitchEffect(){

    const scene =
        document.getElementById("scene");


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


// ===============================
// 타이핑 종료 기다리기
// ===============================

function waitForTypingEnd(callback){

    const check =
        setInterval(()=>{

            if(!typing){

                clearInterval(check);

                callback();

            }

        },50);

}


// ===============================
// 숫자 입력 처리
// ===============================

function submitAnswer(){

    const answer =
        numberInput.value.trim();


    if(answer === ""){

        numberInput.focus();

        return;

    }


    // =========================
    // 1단계 : 인형 암호
    // =========================

    if(missionStage === 1){

        if(answer === "1777"){

    hideNumberInput();

    postDollProgress = 0;

    dollAnswerCorrect = true;

        // 인형 미션 타이틀 숨기기
    missionTitle.classList.remove("show");
    missionTitle.style.opacity = "0";

    typeText(
        dollCorrectScenes[0]
    );

    return;
    }


        // =========================
        // 1단계 오답
        // =========================

        wrongAnswerCount++;

        hideNumberInput();

        showGlitchEffect();

        strongVibration();

typeText(
    `아이의 심기가 불편해보인다...`,
    ()=>{

        setTimeout(()=>{

            showNumberInput();

        },300);

    }
);


        return;

    }


    // =========================
    // 2단계 : 표식 번호 1798
    // =========================

    if(missionStage === 2){

        if(answer === "1798"){

            hideNumberInput();

            typeText(
                `대숲바람길에서 무사히 빠져나왔다...`,
                ()=>{

                    setTimeout(()=>{

                        fadeOut(
                            "08_mission25.html"
                        );

                    },800);

                }
            );


            return;

        }


        // =========================
        // 2단계 오답
        // =========================

        wrongAnswerCount++;

        hideNumberInput();

        showGlitchEffect();

        strongVibration();

        typeText(
            `아무래도 무언가 잘못된 것 같다...`,
            ()=>{

                setTimeout(()=>{

                    showNumberInput();

                },300);

            }
        );


        return;

    }

}


// ===============================
// 페이지 로드
// ===============================

window.addEventListener("load",()=>{

    console.log("Mission2 Load");


    // =========================
    // DOM 연결
    // =========================

    dialogBox =
        document.getElementById("dialogBox");

    dialogText =
        document.getElementById("dialogText");

    touchText =
        document.getElementById("touchText");

    backButton =
        document.getElementById("backButton");

    ruleButton =
        document.getElementById("ruleButton");

    missionBgm =
        document.getElementById("missionBgm");

    missionBgm =
    document.getElementById("missionBgm");

missionIngBgm =
    document.getElementById("missionIngBgm");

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


    missionTitle =
        document.getElementById("missionTitle");


    choiceButtons =
        document.getElementById("choiceButtons");

    choiceButton1 =
        document.getElementById("choiceButton1");

    choiceButton2 =
        document.getElementById("choiceButton2");


    eyeGlitch =
        document.getElementById("eyeGlitch");

    eyeBgm =
    document.getElementById("eyeBgm");    

    eyeBgm.volume = 1.0;

    numberInputBox =
        document.getElementById("numberInputBox");

    numberInput =
        document.getElementById("numberInput");

    inputButton =
        document.getElementById("inputButton");


    // =========================
    // 초기 상태
    // =========================

    dialogBox.classList.remove("show");

    touchText.style.opacity = "0";

    choiceButtons.classList.remove("show");

    numberInputBox.classList.remove("show");

    missionTitle.classList.remove("show");

    eyeGlitch.classList.remove("show");


    // =========================
    // 이전 버튼
    // =========================

    backButton.style.display = "block";


    backButton.addEventListener("click",(e)=>{

        e.stopPropagation();

        fadeOut(
            "07_mission1.html"
        );

    });


    // =========================
    // 규칙서 버튼
    // =========================

    ruleButton.classList.add("show");


    ruleButton.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePage1.style.display =
            "block";

        rulePage2.style.display =
            "none";


        prevRule.style.display =
            "none";

        nextRule.style.display =
            "block";

        closeRule.style.display =
            "none";


        rulePopup.classList.add("show");

        ruleOpen = true;

    });


    nextRule.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePage1.style.display =
            "none";

        rulePage2.style.display =
            "block";


        nextRule.style.display =
            "none";

        prevRule.style.display =
            "block";

        closeRule.style.display =
            "block";

    });


    prevRule.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePage1.style.display =
            "block";

        rulePage2.style.display =
            "none";


        prevRule.style.display =
            "none";

        nextRule.style.display =
            "block";

        closeRule.style.display =
            "none";

    });


    closeRule.addEventListener("click",(e)=>{

        e.stopPropagation();

        rulePopup.classList.remove("show");

        ruleOpen = false;

    });


    // =========================
    // 선택지 1
    // =========================

    choiceButton1.addEventListener("click",(e)=>{

        e.stopPropagation();


        if(typing) return;

        if(ruleOpen) return;


        hideChoiceButtons();

        showGlitchEffect();

        strongVibration();

        typeText(
            "규칙서를 다시 살펴보자...",
            ()=>{

                setTimeout(()=>{

                    showChoiceButtons();

                },300);

            }
        );

    });


    // =========================
    // 선택지 2
    // =========================

    choiceButton2.addEventListener("click",(e)=>{

        e.stopPropagation();


        if(typing) return;

        if(ruleOpen) return;


        hideChoiceButtons();


        missionStage = 1;

        dollMissionStarting = true;

        showMissionTitle(
            "검은 상자에 손을 넣어<br>인형을 찾아 주세요."
        );


        setTimeout(()=>{

        dollMissionStarting = false;

            typeText(
                dollScenes[0],
                ()=>{

                    setTimeout(()=>{

                        showNumberInput();

                    },300);

                }
            );

        },1200);

    });


    // =========================
    // 입력 버튼
    // =========================

    inputButton.addEventListener("click",(e)=>{

        e.stopPropagation();

        submitAnswer();

    });


    // =========================
    // 엔터
    // =========================

    numberInput.addEventListener("keydown",(e)=>{

        if(e.key === "Enter"){

            e.preventDefault();

            submitAnswer();

        }

    });


document.addEventListener("click",()=>{

    if(!introFinished) return;

    if(ruleOpen) return;

    if(inputMode) return;

    if(typing) return;


    // =========================
    // 1777 정답 이후 진행
    // =========================

    if(
    missionStage === 1 &&
    dollAnswerCorrect &&
    !dollMissionStarting
    ){

        // ① 아이가 사라졌다는 대사
        // 다음 터치 → 인형을 다시 넣자
        if(postDollProgress === 0){

            postDollProgress = 1;

            typeText(
                dollCorrectScenes[1]
            );

            return;
        }


        // ② 다음 터치 → 미션 타이틀
        if(postDollProgress === 1){

            postDollProgress = 2;

            missionStage = 2;

            showMissionTitle(
                `세 번째 순라 장소인<br>
                '영랑효공원 ■■'로 가시오.`
            );

            return;
        }

    }


    // =========================
    // 다음 장소 대사
    // =========================

    if(missionStage === 2){

        // ③ 미션 타이틀 다음
        if(postDollProgress === 2){

            postDollProgress = 3;

            typeText(
                nextPlaceScenes[0]
            );

            return;
        }


        // ④
        if(postDollProgress === 3){

            postDollProgress = 4;

            typeText(
                nextPlaceScenes[1]
            );

            return;
        }


        // ⑤
        if(postDollProgress === 4){

            postDollProgress = 5;

            typeText(
                nextPlaceScenes[2]
            );

            return;
        }


        // ⑥ 마지막 대사
        if(postDollProgress === 5){

            postDollProgress = 6;

            typeText(
                nextPlaceScenes[3],
                ()=>{

                    setTimeout(()=>{

                        showNumberInput();

                    },300);

                }
            );

            return;
        }

    }


    // =========================
    // 기존 미션2 초반 대사
    // =========================

    if(!firstTouch){

        firstTouch = true;

        dialogBox.classList.add("show");

        positionDialog();

        typeText(
            scenes[currentScene]
        );

        currentScene++;

        return;
    }


    if(currentScene < scenes.length){

    // "...!" 대사가 시작되는 순간
    if(scenes[currentScene] === `...!`){

        showEyeGlitch();

    }

    typeText(
        scenes[currentScene]
    );

    currentScene++;

    return;
}

    // =========================
    // 선택지 등장
    // =========================

    if(
        currentScene >= scenes.length &&
        missionStage === 0
    ){

        showChoiceButtons();

        return;
    }

});


    // =========================
    // 입력 초기화
    // =========================

    numberInput.addEventListener("focus",()=>{

        numberInput.select();

    });


    // =========================
    // 초기화
    // =========================

    setTimeout(()=>{

        introFinished = true;

        touchText.style.opacity = "1";

        positionDialog();

    },500);

    startMissionBgm();

    document.addEventListener(
    "pointerdown",
    startMissionBgm,
    { once: true }
);

});


// ===============================
// 페이지 이동
// ===============================

function fadeOut(url){

    const fade =
        document.getElementById("fade");


    if(!fade){

        window.location.href =
            url;

        return;

    }


    fade.style.opacity = "1";


    setTimeout(()=>{

        window.location.href =
            url;

    },1200);

}