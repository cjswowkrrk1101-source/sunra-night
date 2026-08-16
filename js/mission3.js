// ===============================
// Mission 3
// ===============================


// ===============================
// DOM
// ===============================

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

let scene;
let fade;
let bellScare;

let bellBgm;
let missionBgm;
let ghost2Bgm;

// ===============================
// 상태
// ===============================

let ruleOpen = false;

let typing = false;

let typingTimer = null;

let firstTouch = false;

let currentScene = 0;

let inputMode = false;

let missionStage = 0;

let wrongAnswerCount = 0;


// ==================================================
// missionStage
//
// 0 = 처음 정자 대사
// 1 = 324 입력
// 2 = 324 정답 이후 대사
// 3 = 24 입력
// 4 = 미션 완료
// ==================================================


// ===============================
// 초기 대사
// ===============================

const scenes = [

    `효공원 정자 위에...
    무언가 있다...`,

    `부자연스러운 움직임...
    꼭 사람이 아닌 것 같다...`,

    `정자 위, 몇몇 기둥에... 
    숫자가 적힌 종이가 묶여 있다...`,

    `...!`,

    `어디선가 방울 소리가 들려온다...`,

    `'그것'은...
    소리에 민감한 것 같다...`
    
];


// ===============================
// 미션 시작 대사
// ===============================

const firstMissionScene =

    `숫자와 금줄에는... 
    무슨 연관이 있는 걸까...`;


// ===============================
// 324 정답 이후 대사
// ===============================

const correctScenes = [

    `겨우 귀신으로부터 도망쳤다...`,

    `이번에는 정말 위험했어...`,

    `어서 순라를 끝내야 할 것 같다...`,

`(표식을 찾아 야간 순라첩에
표식에 적힌 번호를 입력하자)`

];


// ===============================
// 최종 대사
// ===============================

const finalScene =

    `네 번째 순라장소에 도착한 것 같다...`;


// ===============================
// 대사창 위치
// ===============================

function positionDialog(){

    const dialog =
        document.getElementById("dialogBox");

    const touch =
        document.getElementById("touchText");


    if(!dialog || !touch){

        return;

    }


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

function typeText(
    text,
    callback = null
){

    /*
        이전 타이핑 타이머가 남아 있으면
        반드시 제거
    */

    if(typingTimer){

        clearTimeout(typingTimer);

        typingTimer = null;

    }


    typing = true;

    startTypingBgm();


    dialogText.innerHTML = "";


    /*
        타이핑 중에는
        터치 안내를 숨김
    */

    touchText.style.opacity = "0";


    let i = 0;


function type(){

    // ===============================
    // "...!" 대사 시작 순간
    // ===============================

    if(
        text === "...!" &&
        i === 0
    ){

        showBellScare();
            // Bell 효과음

    if(bellBgm){

        bellBgm.currentTime = 0;

        bellBgm.play().catch(
            error => {

                console.log(
                    "Bell BGM 재생 실패:",
                    error
                );

            }
        );

    }


    }


    dialogText.innerHTML =

        text
            .substring(0,i+1)
            .replace(
                /\n/g,
                "<br>"
            );


    if(i >= text.length){

            typing = false;

                stopTypingBgm();

            typingTimer = null;


            /*
                입력창을 사용하는 중이 아니라면
                터치 안내 표시
            */

            if(!inputMode){

                touchText.style.opacity =
                    "1";

            }


            if(callback){

                callback();

            }


            return;

        }


        i++;


        typingTimer =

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

    missionTitle.classList.remove(
        "show"
    );


    void missionTitle.offsetWidth;


    missionTitle.classList.add(
        "show"
    );

}


// ===============================
// 미션 타이틀 교체
// ===============================

function changeMissionTitle(){

    /*
        기존 타이틀 제거
    */

    missionTitle.classList.remove(
        "show"
    );


    /*
        강제로 애니메이션 초기화
    */

    void missionTitle.offsetWidth;


    /*
        내용 변경
    */

    missionTitle.innerHTML =

        `네 번째 순라 장소인
        <span id="missionPlace">
        <br>'영랑효공원 우물'
        </span>
        로 가시오.`;


    /*
        새 타이틀 등장
    */

    missionTitle.classList.add(
        "show"
    );

}

function showBellScare(){

    if(!bellScare){

        return;

    }


    // 화면 글리치

    scene.classList.remove(
        "glitch"
    );

    void scene.offsetWidth;

    scene.classList.add(
        "glitch"
    );


    // Bell 이미지 초기화

    bellScare.classList.remove(
        "bellScareShow"
    );

    void bellScare.offsetWidth;


    // Bell 등장

    bellScare.classList.add(
        "bellScareShow"
    );


    // 강한 진동

    if(navigator.vibrate){

        navigator.vibrate([
            250,
            50,
            300,
            50,
            350
        ]);

    }


    // 글리치 종료

    setTimeout(()=>{

        scene.classList.remove(
            "glitch"
        );

    },400);


    // Bell 종료

    setTimeout(()=>{

        bellScare.classList.remove(
            "bellScareShow"
        );

    },600);

}


// ===============================
// 숫자 입력창 표시
// ===============================

function showNumberInput(){

    inputMode = true;


    /*
        현재 단계에 따라
        입력 자리수 변경
    */

    if(missionStage === 1){

        numberInput.maxLength = 3;

        numberInput.placeholder =
            "_ _ _";

    }


    else if(missionStage === 3){

        numberInput.maxLength = 4;

        numberInput.placeholder =
            "_ _ _ _";

    }


    numberInputBox.classList.add(
        "show"
    );


    /*
        자동 키패드 방지

        참가자가 직접 입력창을
        눌렀을 때만 키패드가 뜸
    */

}


// ===============================
// 숫자 입력창 숨김
// ===============================

function hideNumberInput(){

    inputMode = false;


    numberInputBox.classList.remove(
        "show"
    );


    numberInput.value = "";

}


// ===============================
// 일반 글리치
// ===============================

function showGlitchEffect(){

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
// 랜덤 귀신 글리치
// ===============================

function showGhostGlitch(){

    const ghost =
        document.getElementById("ghostGlitch");

    if(!ghost) return;


    // ===============================
    // 귀신 등장
    // ===============================

    ghost.classList.remove("show");

    void ghost.offsetWidth;

    ghost.classList.add("show");

        // ===============================
    // 귀신2 BGM
    // ===============================

    if(ghost2Bgm){

        ghost2Bgm.currentTime = 0;

        ghost2Bgm.play().catch(
            error => {

                console.log(
                    "Ghost2 BGM 재생 실패:",
                    error
                );

            }
        );

    }


    // ===============================
    // 화면 글리치
    // ===============================

    scene.classList.remove("glitch");

    void scene.offsetWidth;

    scene.classList.add("glitch");


    setTimeout(()=>{

        scene.classList.remove("glitch");

    },400);


    // ===============================
    // 강한 진동
    // ===============================

    if(navigator.vibrate){

        navigator.vibrate([
            250,
            50,
            300,
            50,
            350
        ]);

    }

}

// ===============================
// 타이핑 종료 기다리기
// ===============================

function waitForTypingEnd(
    callback
){

    const check =

        setInterval(()=>{

            if(!typing){

                clearInterval(
                    check
                );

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


    // =========================
    // 빈 입력
    // =========================

    if(answer === ""){

        numberInput.focus();

        return;

    }


    // ==================================================
    // 1단계 : 324
    // ==================================================

    if(missionStage === 1){


        // =========================
        // 324 정답
        // =========================

        if(answer === "324"){

            hideNumberInput();


            /*
                기존 미션 타이틀을
                새로운 타이틀로 교체
            */

            changeMissionTitle();


            /*
                타이틀이 뜨는 동시에
                첫 번째 정답 후 대사
            */

            setTimeout(()=>{

                missionStage = 2;


                typeText(

                    correctScenes[0]

                );

            },300);


            return;

        }


        // =========================
        // 324 오답
        // =========================

        wrongAnswerCount++;


        hideNumberInput();


        /*
            글리치
        */

        showGlitchEffect();


        /*
            강한 진동
        */

        strongVibration();


        /*
            오답 대사
        */

        typeText(

            `귀신이 다가오고 있다...
서둘러야 할 것 같다...`,

            ()=>{

                setTimeout(()=>{

                    showNumberInput();

                },300);

            }

        );


        return;

    }


    // ==================================================
    // 2단계 : 324 정답 이후
    //
    // 여기서는 입력을 받지 않는다.
    //
    // 터치로만 대사를 진행한다.
    // ==================================================

    if(missionStage === 2){

        return;

    }


    // ==================================================
    // 3단계 : 표식 번호 1737
    // ==================================================

    if(missionStage === 3){


        // =========================
        // 1737 정답
        // =========================

        if(answer === "1737"){

            hideNumberInput();


            typeText(

                finalScene,

                ()=>{

                    missionStage = 4;


                    setTimeout(()=>{

                        fadeOut(
                            "10_mission4.html"
                        );

                    },800);

                }

            );


            return;

        }


        // =========================
        // 24 오답
        // =========================

        wrongAnswerCount++;


        hideNumberInput();


        showGlitchEffect();


        strongVibration();


        typeText(

            `아무래도 무언가
            잘못된 것 같다...`,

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
// 화면 터치
// ===============================

document.addEventListener(
    "click",
    (e)=>{


        // =========================
        // 입력창 클릭
        // =========================

        if(
            e.target.closest(
                "#numberInputBox"
            )
        ){

            return;

        }


        // =========================
        // 상단 버튼
        // =========================

        if(
            e.target.closest(
                "#backButton"
            )
        ){

            return;

        }


        if(
            e.target.closest(
                "#ruleButton"
            )
        ){

            return;

        }


        // =========================
        // 규칙서 열림
        // =========================

        if(ruleOpen){

            return;

        }


        // =========================
        // 타이핑 중
        // =========================

        if(typing){

            return;

        }


        // =========================
        // 입력 모드
        // =========================

        if(inputMode){

            return;

        }


// ==================================================
// Stage 0
// ==================================================

if(missionStage === 0){

    if(currentScene === 0){

        dialogBox.classList.add("show");


        // ===============================
        // 첫 대사 시작과 동시에 귀신 등장
        // ===============================

        showGhostGlitch();


        typeText(
            scenes[0]
        );

        currentScene = 1;

        return;
    }


    // 두 번째 이후 터치
    if(
        currentScene <
        scenes.length
    ){

        typeText(
            scenes[currentScene]
        );

        currentScene++;

        return;

    }


    // 모든 초기 대사 종료
    typeText(

        firstMissionScene,

        ()=>{

            showMissionTitle();

            missionStage = 1;

            setTimeout(()=>{

                showNumberInput();

            },300);

        }

    );

    return;

}


        // ==================================================
        // Stage 2
        //
        // 453 정답 이후
        // ==================================================

        if(missionStage === 2){


            /*
                현재 화면에
                "겨우 정자에서 빠져나왔다..."
                가 출력된 상태.
            */


            typeText(

                correctScenes[1],

                ()=>{

                    /*
                        다음 터치 대기
                    */

                }

            );


            /*
                한 번 터치했으므로
                다음 터치에서는
                다음 대사가 나가도록
                진행 단계 변경
            */

            missionStage = 2.1;


            return;

        }


        // ==================================================
        // Stage 2.1
        // ==================================================

        if(missionStage === 2.1){


            typeText(

                correctScenes[2],

                ()=>{

                    // 다음 터치 대기

                }

            );


            missionStage = 2.2;


            return;

        }


        // ==================================================
        // Stage 2.2
        // ==================================================

        if(missionStage === 2.2){


            typeText(

                correctScenes[3],

                ()=>{

                    /*
                        이 대사가 끝난 후
                        24 입력 가능
                    */

                    missionStage = 3;


                    setTimeout(()=>{

                        showNumberInput();

                    },300);

                }

            );


            return;

        }

    }
);


// ===============================
// 규칙서
// ===============================

function setupRules(){


    // =========================
    // 규칙서 열기
    // =========================

    ruleButton.addEventListener(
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


            rulePopup.classList.add(
                "show"
            );


            ruleOpen = true;

        }
    );


    // =========================
    // 다음
    // =========================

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


    // =========================
    // 이전
    // =========================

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


    // =========================
    // 닫기
    // =========================

    closeRule.addEventListener(
        "click",
        (e)=>{

            e.stopPropagation();


            rulePopup.classList.remove(
                "show"
            );


            ruleOpen = false;

        }
    );

}


// ===============================
// 페이지 이동
// ===============================

function fadeOut(url){

    fade.style.opacity = "1";


    setTimeout(()=>{

        window.location.href =
            url;

    },1200);

}


// ===============================
// 페이지 로드
// ===============================

window.addEventListener(
    "load",
    ()=>{


        console.log(
            "Mission 3 Load"
        );


        // =========================
        // DOM 연결
        // =========================

        scene =
            document.getElementById(
                "scene"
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


        fade =
            document.getElementById(
                "fade"
            );

        bellScare =
        document.getElementById(
        "bellScare"
            );

            bellBgm =
    document.getElementById(
        "bellBgm"
    );

    missionBgm =
    document.getElementById(
        "missionBgm"
    );

    ghost2Bgm =
    document.getElementById(
        "ghost2Bgm"
    );


        // =========================
        // 초기 상태
        // =========================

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


        // =========================
        // 이전 버튼
        // =========================

        backButton.style.display =
            "block";


        backButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();


                fadeOut(
                    "08_mission2.html"
                );

            }
        );


        // =========================
        // 규칙서
        // =========================

        ruleButton.classList.add(
            "show"
        );


        setupRules();


        // =========================
        // 입력 버튼
        // =========================

        inputButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();


                submitAnswer();

            }
        );


        // =========================
        // 엔터 입력
        // =========================

        numberInput.addEventListener(
            "keydown",
            (e)=>{

                if(e.key === "Enter"){

                    e.preventDefault();


                    submitAnswer();

                }

            }
        );

        // =========================
        // 위치 계산
        // =========================

        setTimeout(()=>{

            positionDialog();

        },100);

        startMissionBgm();

document.addEventListener(
    "pointerdown",
    startMissionBgm,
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