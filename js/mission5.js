// ===============================
// Mission 5
// ===============================


// ===============================
// DOM
// ===============================

let background;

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

let numberInputBox;
let numberInput;
let inputButton;

let formulaBox;
let formulaResult;

let formula1;
let formula2;
let formula3;
let formula4;
let formula5;

let jumpScare;
let jumpScareImage;

let endingChoices;
let turnButton1;
let turnButton2;

let endingRed;
let endingWhite;
let endingNarration;

let runningBgm;
let typingBgm;
let screamBgm;
let happyBgm;
let missionBgm;
let missionIngBgm;

// ===============================
// 상태
// ===============================

let introFinished = false;
let missionBgmTransitioned = false;

let ruleOpen = false;

let typing = false;
let firstTouch = false;

let currentScene = 0;

let inputMode = false;

let missionStage = 0;

// 0 = 일반 대사
// 1 = 규칙서 복원 미션
// 2 = 엔딩 전 대사
// 3 = 엔딩 선택지
// 4 = 사망 엔딩
// 5 = 생존 엔딩

let endingLocked = false;

let answerSubmitted = false;

let wrongAnswerCount = 0;

let survivalTimer = null;


// ===============================
// 기본 대사
// ===============================

const scenes = [

    `(군자정 위로 훼손된 규칙서가 보인다)`,

    `(주변에는 피로 쓰인 규칙들이 걸려 있다)`,

    `...
...`,

    `내가 잇지 않으면...
이대로 잊히고 말 거야...`,

    `다음 순라자를 위해
규칙서를 복원하자...`

];


// ===============================
// 정답 이후 대사
// ===============================

const endingScenes = [

    `드디어...`,

    `무사히 순라를 끝마쳤다...`,

    `살아남아서 정말 다행이야...`,

    `이제 집으로...`

];


// ===============================
// 수식 상자별 점프 스케어
// ===============================

const formulaScares = {

    formula1:
        "assets/child.png",

    formula2:
        "assets/card.png",

    formula3:
        "assets/caution.png",

    formula4:
        "assets/ghost2.png",

    formula5:
        "assets/rulebook2.png"

};

// ===============================
// 수식 상자 점프 스케어
// ===============================

function showFormulaScare(formulaId){

    if(
        !jumpScare ||
        !jumpScareImage
    ){

        return;

    }


    const image =
        formulaScares[formulaId];


    if(!image){

        return;

    }


    // 점프 스케어 이미지 변경

    jumpScareImage.src =
        image;


    // 진동

    strongVibration();


    // 기존 애니메이션 초기화

    jumpScare.classList.remove(
        "show"
    );


    void jumpScare.offsetWidth;


    // 점프 스케어 표시

    jumpScare.classList.add(
        "show"
    );


    setTimeout(()=>{

        jumpScare.classList.remove(
            "show"
        );

    },700);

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
        touchRect.top -
        dialog.offsetHeight -
        gap;

    dialog.style.top =
        top + "px";

}

function startMission5Bgm(){

    if(!missionBgm){
        return;
    }

    missionBgm.loop = true;

    missionBgm.volume = 1;

    missionBgm.play().catch(
        error => {

            console.log(
                "mission5 BGM 재생 실패:",
                error
            );

        }
    );

}

function transitionToMissionIngBgm(){

    if(
        missionBgmTransitioned ||
        !missionBgm ||
        !missionIngBgm
    ){
        return;
    }

    missionBgmTransitioned = true;


    // mission_ing 준비
    missionIngBgm.loop = true;
    missionIngBgm.volume = 0;


    missionIngBgm.play().catch(
        error => {

            console.log(
                "mission 진행 BGM 재생 실패:",
                error
            );

        }
    );


    const fadeDuration = 1000;
    const step = 50;

    const volumeStep =
        step / fadeDuration;


    const fadeTimer =
        setInterval(()=>{

            // 기존 BGM 감소
            missionBgm.volume =
                Math.max(
                    0,
                    missionBgm.volume -
                    volumeStep
                );


            // 새 BGM 증가
            missionIngBgm.volume =
                Math.min(
                    1,
                    missionIngBgm.volume +
                    volumeStep
                );


            // 크로스페이드 완료
            if(
                missionBgm.volume <= 0 &&
                missionIngBgm.volume >= 1
            ){

                clearInterval(
                    fadeTimer
                );

                missionBgm.pause();

                missionBgm.currentTime = 0;

            }

        },step);

}

    function fadeOutMissionIngBgm(){

    if(
        !missionIngBgm ||
        missionIngBgm.paused
    ){
        return;
    }

    const fadeDuration = 1500;
    const step = 50;

    const volumeStep =
        1 / (fadeDuration / step);

    const fadeTimer =
        setInterval(()=>{

            missionIngBgm.volume =
                Math.max(
                    0,
                    missionIngBgm.volume -
                    volumeStep
                );


            if(
                missionIngBgm.volume <= 0
            ){

                clearInterval(
                    fadeTimer
                );

                missionIngBgm.pause();

                missionIngBgm.currentTime = 0;

                missionIngBgm.volume = 1;

            }

        }, step);

}

// ===============================
// 대사 타이핑
// ===============================

function typeText(
    text,
    callback = null
){

    typing = true;
    startTypingBgm()

    dialogText.innerHTML = "";

    touchText.style.opacity = "0";

    let i = 0;


    function type(){

        dialogText.innerHTML =
            text
                .substring(0,i + 1)
                .replace(
                    /\n/g,
                    "<br>"
                );


        if(i >= text.length){

            typing = false;
            stopTypingBgm()

            touchText.style.opacity = "1";


            if(callback){

                callback();

            }

            return;

        }


        i++;

        setTimeout(
            type,
            70
        );

    }


    type();

}


// ===============================
// 미션 타이틀
// ===============================

function showMissionTitle(){

    missionTitle.classList.add(
        "show"
    );

}


function hideMissionTitle(){

    missionTitle.classList.remove(
        "show"
    );

}


// ===============================
// 숫자 입력창 표시
// ===============================

function showNumberInput(){

    inputMode = true;

    numberInputBox.classList.add(
        "show"
    );

}


function hideNumberInput(){

    inputMode = false;

    numberInputBox.classList.remove(
        "show"
    );

    numberInput.value = "";

}


// ===============================
// 수식 표시
// ===============================

function showFormula(){

    formulaBox.classList.add(
        "show"
    );

}


function hideFormula(){

    formulaBox.classList.remove(
        "show"
    );

}


// ===============================
// 수식 계산
// ===============================

function calculateFormula(){

    const a =
        parseFloat(formula1.value);

    const b =
        parseFloat(formula2.value);

    const c =
        parseFloat(formula3.value);

    const d =
        parseFloat(formula4.value);

    const e =
        parseFloat(formula5.value);


    if(
        Number.isNaN(a) ||
        Number.isNaN(b) ||
        Number.isNaN(c) ||
        Number.isNaN(d) ||
        Number.isNaN(e)
    ){

        formulaResult.textContent =
            "___";

        return null;

    }


    if(e === 0){

        formulaResult.textContent =
            "ERROR";

        return null;

    }


    const result =
        a +
        b * c -
        d / e;


    if(Number.isInteger(result)){

        formulaResult.textContent =
            result;

    }
    else{

        formulaResult.textContent =
            result.toFixed(2);

    }


    return result;

}


// ===============================
// 수식 입력값
// ===============================

function restrictNumberInput(input){

    input.addEventListener(
        "input",
        ()=>{

            input.value =
                input.value.replace(
                    /[^0-9]/g,
                    ""
                );

            calculateFormula();

        }
    );

}


// ===============================
// 글리치 효과
// ===============================

function showGlitchEffect(){

    const scene =
        document.getElementById(
            "scene"
        );


    scene.classList.remove(
        "glitch"
    );


    void scene.offsetWidth;


    scene.classList.add(
        "glitch"
    );


    setTimeout(()=>{

        scene.classList.remove(
            "glitch"
        );

    },600);

}


// ===============================
// 강한 진동
// ===============================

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
// 규칙서
// ===============================

function openRuleBook(){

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

    rulePopup.classList.add(
        "show"
    );

    ruleOpen = true;

}


function closeRuleBook(){

    rulePopup.classList.remove(
        "show"
    );

    ruleOpen = false;

}


// ===============================
// 미션 5 정답 처리
// ===============================

function submitAnswer(){

    const answer =
        numberInput.value.trim();


    if(answer === ""){

        numberInput.focus();

        return;

    }


    // =========================
    // 정답
    // =========================

    if(
        missionStage === 1 &&
        answer === "69"
    ){

        answerSubmitted = true;

        hideNumberInput();

        fadeOutMissionIngBgm();

        hideFormula();

        hideMissionTitle();

        missionStage = 2;


        setTimeout(()=>{

            missionTitle.innerHTML =

                `축하합니다.<br>
                순라가
                <span id="missionPlace">
                ■■ ■ ■■■■■
                </span>`;

            showMissionTitle();


            // 드디어...
            typeText(
                endingScenes[0],
                ()=>{

                    setTimeout(()=>{

                        startBlackEnding();

                    },2500);

                }
            );


        },500);


        return;

    }


    // =========================
    // 오답
    // =========================

    if(missionStage === 1){

        wrongAnswerCount++;

        hideNumberInput();

        showGlitchEffect();

        strongVibration();

        typeText(
            `규칙의 순서에 유의하자...`,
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
// 귀가 장면 시작
// ===============================

function startBlackEnding(){

    hideMissionTitle();

    hideFormula();

    hideNumberInput();

    touchText.style.opacity =
        "0";


    // 대사창 숨기기

    dialogBox.classList.remove(
        "show"
    );


    dialogText.innerHTML = "";


    const fade =
        document.getElementById(
            "fade"
        );


    // ==========================
    // 천천히 검정색으로
    // ==========================

    fade.style.opacity = "1";


    setTimeout(()=>{

        // ==========================
        // 검정 화면에서
        // 배경을 귀가용으로 교체
        // ==========================

        background.style.backgroundImage =
            "url('assets/background_gohome.png')";


        // 배경 교체 후
        // 천천히 다시 나타남

        setTimeout(()=>{

            fade.style.opacity = "0";


            // ==========================
            // 배경이 나타난 뒤
            // 대사창 다시 표시
            // ==========================

            setTimeout(()=>{

                dialogBox.classList.add(
                    "show"
                );


                positionDialog();


                currentScene = 0;


                typeText(
                    endingScenes[1]
                );


            },2800);


        },500);


    },2800);

}


// ===============================
// 엔딩 전 대사 터치 진행
// ===============================

function handleEndingDialogue(){

    if(
        missionStage !== 2
    ){

        return false;

    }


    if(
        currentScene === 0
    ){

        typeText(
            endingScenes[2]
        );

        currentScene++;

        return true;

    }


    if(
        currentScene === 1
    ){

        typeText(
            endingScenes[3],
            ()=>{

                setTimeout(()=>{

                    startRunningEnding();

                },500);

            }
        );

        currentScene++;

        return true;

    }


    return true;

}

// ===============================
// 엔딩 나레이션 출력
// ===============================

function showEndingNarration(
    text,
    type
){

    // 기존 글자 제거

    endingNarration.innerHTML = "";


    // 색상 초기화

    endingNarration.classList.remove(
        "death"
    );


    if(type === "death"){

        endingNarration.classList.add(
            "death"
        );

    }


    // 화면에 표시

    endingNarration.classList.add(
        "show"
    );


    // 타이핑 BGM 시작

    if(typingBgm){

        typingBgm.loop = true;

        typingBgm.currentTime = 0;

        typingBgm.play().catch(
            error => {

                console.log(
                    "typing BGM 재생 실패:",
                    error
                );

            }
        );

    }


    // 타이핑

    let index = 0;


    function typeEndingText(){

        if(index >= text.length){

            // 타이핑 완료

            if(typingBgm){

                typingBgm.pause();

                typingBgm.currentTime = 0;

            }

            return;

        }


        const currentChar =
            text[index];


        // 줄바꿈 처리

        if(currentChar === "\n"){

            endingNarration.innerHTML +=
                "<br>";

        }
        else{

            endingNarration.innerHTML +=
                currentChar;

        }


        index++;


        setTimeout(
            typeEndingText,
            90
        );

    }


    typeEndingText();

}

// ===============================
// 달리는 소리 + 선택지
// ===============================

function startRunningEnding(){

    missionStage = 3;

    touchText.style.opacity = "0";


    // 현재는 테스트용 typing_bgm
    if(runningBgm){

        runningBgm.loop = true;

        runningBgm.currentTime = 0;

        runningBgm.play().catch(
            error => {

                console.log(
                    "running BGM 재생 실패:",
                    error
                );

            }
        );

    }


    typeText(
        `(누군가 달려오는 소리가 들린다)`,
        ()=>{

            setTimeout(()=>{

                showEndingChoices();

            },200);

        }
    );

}


// ===============================
// 선택지 표시
// ===============================

function showEndingChoices(){

    if(endingLocked) return;

    endingChoices.classList.add(
        "show"
    );


    // 10초 동안 아무것도 하지 않으면
    // 생존 엔딩

    survivalTimer =
        setTimeout(()=>{

            showSurvivalEnding();

        },10000);

}


// ===============================
// 사망 엔딩
// ===============================

function showDeathEnding(){

    if(endingLocked) return;

    endingLocked = true;

    missionStage = 4;


    if(survivalTimer){

        clearTimeout(
            survivalTimer
        );

    }


    // 선택지 제거

    endingChoices.classList.remove(
        "show"
    );


    // 달리는 소리 정지

    if(runningBgm){

        runningBgm.pause();

        runningBgm.currentTime = 0;

    }


    // ==========================
    // 진동
    // ==========================

    strongVibration();


    // ==========================
    // scream BGM
    // ==========================

    if(screamBgm){

        screamBgm.currentTime = 0;

        screamBgm.play().catch(
            error => {

                console.log(
                    "scream BGM 재생 실패:",
                    error
                );

            }
        );

    }


    // ==========================
    // 빨간 화면
    // ==========================

    endingRed.classList.add(
        "show"
    );


    // ==========================
    // 대사창은 사용하지 않음
    // ==========================

    dialogBox.classList.remove(
        "show"
    );


    touchText.style.opacity =
        "0";


    // ==========================
    // 빨간 화면 위 나레이션
    // ==========================

    setTimeout(()=>{

        showEndingNarration(

            `이런, 규칙을 어기셨군요.
죄송합니다.
당신은 순라에서
사망하였습니다.`,

            "death"

        );

    },1000);

}

// ===============================
// 생존 엔딩
// ===============================

// ===============================
// 생존 엔딩
// ===============================

function showSurvivalEnding(){

    if(endingLocked) return;

    endingLocked = true;

    missionStage = 5;


    endingChoices.classList.remove(
        "show"
    );


    // 달리는 BGM 정지

    if(runningBgm){

        runningBgm.pause();

        runningBgm.currentTime = 0;

    }


    // ==========================
    // happy BGM
    // ==========================

    if(happyBgm){

        happyBgm.currentTime = 0;

        happyBgm.play().catch(
            error => {

                console.log(
                    "happy BGM 재생 실패:",
                    error
                );

            }
        );

    }


    // ==========================
    // 흰색 화면
    // ==========================

    endingWhite.classList.add(
        "show"
    );


    // ==========================
    // 대사창 제거
    // ==========================

    dialogBox.classList.remove(
        "show"
    );


    touchText.style.opacity =
        "0";


    // ==========================
    // 흰 화면 위 나레이션
    // ==========================

    setTimeout(()=>{

        showEndingNarration(

`           끝까지 규칙을 지키셨군요.
축하합니다,
 당신은 순라에서
살아남았습니다.`,

            "survival"

        );

    },2500);

}

// ===============================
// 페이지 로드
// ===============================

window.addEventListener(
    "load",
    ()=>{

        console.log(
            "Mission5 Load"
        );


        // ==========================
        // DOM
        // ==========================

        background =
            document.getElementById(
                "background"
            );


        dialogBox =
            document.getElementById(
                "dialogBox"
            );


        dialogText =
            document.getElementById(
                "dialogText"
            );


        touchText =
            document.getElementById(
                "touchText"
            );


        backButton =
            document.getElementById(
                "backButton"
            );


        ruleButton =
            document.getElementById(
                "ruleButton"
            );


        rulePopup =
            document.getElementById(
                "rulePopup"
            );


        rulePage1 =
            document.getElementById(
                "rulePage1"
            );


        rulePage2 =
            document.getElementById(
                "rulePage2"
            );


        prevRule =
            document.getElementById(
                "prevRule"
            );


        nextRule =
            document.getElementById(
                "nextRule"
            );


        closeRule =
            document.getElementById(
                "closeRule"
            );


        missionTitle =
            document.getElementById(
                "missionTitle"
            );


        numberInputBox =
            document.getElementById(
                "numberInputBox"
            );


        numberInput =
            document.getElementById(
                "numberInput"
            );


        inputButton =
            document.getElementById(
                "inputButton"
            );


        formulaBox =
            document.getElementById(
                "formulaBox"
            );


        formulaResult =
            document.getElementById(
                "formulaResult"
            );


        formula1 =
            document.getElementById(
                "formula1"
            );


        formula2 =
            document.getElementById(
                "formula2"
            );


        formula3 =
            document.getElementById(
                "formula3"
            );


        formula4 =
            document.getElementById(
                "formula4"
            );


        formula5 =
            document.getElementById(
                "formula5"
            );


        jumpScare =
            document.getElementById(
                "jumpScare"
            );


        jumpScareImage =
            document.getElementById(
                "jumpScareImage"
            );


        endingChoices =
            document.getElementById(
                "endingChoices"
            );


        turnButton1 =
            document.getElementById(
                "turnButton1"
            );


        turnButton2 =
            document.getElementById(
                "turnButton2"
            );


        endingRed =
            document.getElementById(
                "endingRed"
            );


        endingWhite =
            document.getElementById(
                "endingWhite"
            );

        endingNarration =
            document.getElementById(
                "endingNarration"
    );    


        runningBgm =
            document.getElementById(
                "runningBgm"
            );

        typingBgm =
            document.getElementById(
                "typingBgm"
            );


        screamBgm =
            document.getElementById(
                "screamBgm"
            );

        happyBgm =
            document.getElementById(
                "happyBgm"
            );

        missionBgm =
            document.getElementById(
                "missionBgm"
    );

        missionIngBgm =
            document.getElementById(
                "missionIngBgm"
    );


        // ==========================
        // 초기 상태
        // ==========================

        dialogBox.classList.remove(
            "show"
        );

        touchText.style.opacity =
            "0";

        missionTitle.classList.remove(
            "show"
        );

        numberInputBox.classList.remove(
            "show"
        );

        formulaBox.classList.remove(
            "show"
        );

        endingChoices.classList.remove(
            "show"
        );

        endingNarration.classList.remove(
           "show"
);

        rulePopup.classList.remove(
            "show"
        );


        // ==========================
        // 이전 버튼
        // ==========================

        backButton.style.display =
            "block";


        backButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                location.href =
                    "10_mission4.html";

            }
        );


        // ==========================
        // 규칙서
        // ==========================

        ruleButton.classList.add(
            "show"
        );


        ruleButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                if(endingLocked) return;

                openRuleBook();

            }
        );


        nextRule.addEventListener(
            "click",
            (e)=>{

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

            }
        );


        prevRule.addEventListener(
            "click",
            (e)=>{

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

            }
        );


        closeRule.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                closeRuleBook();

            }
        );


        // ==========================
        // 수식 입력
        // ==========================

        restrictNumberInput(
            formula1
        );

        restrictNumberInput(
            formula2
        );

        restrictNumberInput(
            formula3
        );

        restrictNumberInput(
            formula4
        );

        restrictNumberInput(
            formula5
        );

        // ==========================
// 수식 칸 클릭 → 점프 스케어
// ==========================

formula1.addEventListener(
    "click",
    (e)=>{

        e.stopPropagation();

        if(endingLocked) return;

        showFormulaScare(
            "formula1"
        );

    }
);


formula2.addEventListener(
    "click",
    (e)=>{

        e.stopPropagation();

        if(endingLocked) return;

        showFormulaScare(
            "formula2"
        );

    }
);


formula3.addEventListener(
    "click",
    (e)=>{

        e.stopPropagation();

        if(endingLocked) return;

        showFormulaScare(
            "formula3"
        );

    }
);


formula4.addEventListener(
    "click",
    (e)=>{

        e.stopPropagation();

        if(endingLocked) return;

        showFormulaScare(
            "formula4"
        );

    }
);


formula5.addEventListener(
    "click",
    (e)=>{

        e.stopPropagation();

        if(endingLocked) return;

        showFormulaScare(
            "formula5"
        );

    }
);


        // ==========================
        // 입력 버튼
        // ==========================

        inputButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                submitAnswer();

            }
        );


        numberInput.addEventListener(
            "keydown",
            (e)=>{

                if(e.key === "Enter"){

                    e.preventDefault();

                    submitAnswer();

                }

            }
        );


        // ==========================
        // 엔딩 선택지
        // ==========================

        turnButton1.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                showDeathEnding();

            }
        );


        turnButton2.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

                showDeathEnding();

            }
        );


        // ==========================
        // 화면 터치
        // ==========================

        document.addEventListener(
            "click",
            ()=>{

                // 엔딩이 끝난 상태
                if(endingLocked){

                    return;

                }


                // 규칙서
                if(ruleOpen){

                    return;

                }


                // 입력 중
                if(inputMode){

                    return;

                }


                // 타이핑 중
                if(typing){

                    return;

                }


                // 엔딩 선택지 상태
                if(
                    missionStage === 3
                ){

                    return;

                }


                // ==========================
                // 첫 터치
                // ==========================

                if(!firstTouch){

                    firstTouch = true;

                    dialogBox.classList.add(
                        "show"
                    );

                    positionDialog();


                    typeText(
                        scenes[currentScene]
                    );


                    currentScene++;

                    return;

                }


                // ==========================
                // 일반 대사
                // ==========================

                if(
                    missionStage === 0 &&
                    currentScene <
                    scenes.length
                ){

                    typeText(
                        scenes[currentScene]
                    );


                    currentScene++;

                    return;

                }


                // ==========================
                // 기본 대사 종료
                // ==========================

                if(
                    missionStage === 0 &&
                    currentScene >=
                    scenes.length
                ){

                    missionStage = 1;


                    showMissionTitle();


                    setTimeout(()=>{

typeText(
`규칙 조각 뒷면에 적힌 번호를
순서대로 입력해 수식을 완성하자...`,
                            ()=>{

                                showFormula();

                                setTimeout(()=>{

                                    showNumberInput();

                                    transitionToMissionIngBgm();

                                },200);

                            }
                        );

                    },500);


                    return;

                }


                // ==========================
                // 엔딩 대사
                // ==========================

                if(
                    missionStage === 2
                ){

                    handleEndingDialogue();

                    return;

                }

            }
        );


        // ==========================
        // 초기 터치 안내
        // ==========================

        positionDialog();

        setTimeout(()=>{

            introFinished = true;

            touchText.style.opacity =
                "1";

        },500);

        startMission5Bgm();

        document.addEventListener(
        "pointerdown",
        startMission5Bgm,
        { once: true }
        );

    }
);


// ===============================
// 화면 크기 변경
// ===============================

window.addEventListener(
    "resize",
    positionDialog
);