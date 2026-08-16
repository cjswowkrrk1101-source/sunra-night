// ===============================
// Mission 2.5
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

let cautionImage;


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

let postCorrectProgress = 0;
let correctSceneProgress = 0;

let wrongAnswerCount = 0;



// ===============================
// 초기 대사
// ===============================

const scenes = [

    `...
    ...`,

`그나저나... 
다음은 어디로 가야하는 거지...?`,

`규칙서에는 반드시 순라장소에
순서대로 방문하라고 적혀있는데...`,

`주변을 잘 둘러보면 
단서가 있을지도 모른다...`

];


// ===============================
// 첫 번째 미션 대사
// ===============================

const firstMissionScene =

    `바닥에 적힌 글자가
    다음 장소에 대한 단서일까...?`;

// ===============================
// 37 특수 글리치 대사
// ===============================

const specialScene =

    `???: 우물 안으로 들어가세요!`;


// ===============================
// 정답 이후 대사
// ===============================

const correctScenes = [

    `아무래도 다음 장소는...
    공원 구석에 있는 정자인 것 같다...`,

    `(표식을 찾아 야간 순라첩에
    표식에 적힌 번호를 입력하자)`

];


// ===============================
// 최종 대사
// ===============================

const finalScene =

    `세 번째 순라장소에 도착한 것 같다...`;


// ===============================
// 대사창 위치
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

    if(typingTimer){

        clearTimeout(typingTimer);

        typingTimer = null;

    }

    typing = true;
    startTypingBgm()
    
    dialogText.innerHTML = "";

    touchText.style.opacity = "0";

    let i = 0;


    function type(){

        dialogText.innerHTML =
            text
                .substring(0,i+1)
                .replace(/\n/g,"<br>");


        if(i >= text.length){

            typing = false;
            stopTypingBgm()

            typingTimer = null;

            touchText.style.opacity = "1";


            if(callback){

                callback();

            }

            return;

        }


        i++;

        typingTimer =
            setTimeout(type,70);

    }


    type();

}


// ===============================
// 미션 타이틀
// ===============================

function showMissionTitle(text = null){

    // 새 문구가 전달된 경우에만 제목 변경
    if(text !== null){

        missionTitle.innerHTML = text;

    }

    missionTitle.classList.remove("show");

    void missionTitle.offsetWidth;

    missionTitle.classList.add("show");

}

// ===============================
// 입력창 표시
// ===============================

function showNumberInput(){

    inputMode = true;

    // =========================
    // 미션 단계에 따라 입력칸 변경
    // =========================

    if(missionStage === 1){

        // 첫 번째 입력 : 2자리
        numberInput.maxLength = 2;
        numberInput.placeholder = "_ _";

    }

    else if(missionStage === 2){

        // 두 번째 입력 : 4자리
        numberInput.maxLength = 4;
        numberInput.placeholder = "_ _ _ _";

    }

    numberInputBox.classList.add("show");

}

// ===============================
// 입력창 숨김
// ===============================

function hideNumberInput(){

    inputMode = false;

    numberInputBox.classList.remove("show");

    numberInput.value = "";

}


// ===============================
// 일반 글리치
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
// 특수 글리치
// ===============================

function showSpecialGlitch(){

    const scene =
        document.getElementById("scene");


    // 일반 글리치
    scene.classList.remove("glitch");

    void scene.offsetWidth;

    scene.classList.add("glitch");


    // 강한 진동
    strongVibration();


    // CAUTION 이미지
    cautionImage.classList.remove("show");

    void cautionImage.offsetWidth;

    cautionImage.classList.add("show");


    setTimeout(()=>{

        scene.classList.remove("glitch");

    },600);


    setTimeout(()=>{

        cautionImage.classList.remove("show");

    },900);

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
// 입력 처리
// ===============================

function submitAnswer(){

    const answer =
        numberInput.value.trim();


    if(answer === ""){

        numberInput.focus();

        return;

    }


    // =================================
    // 첫 번째 입력
    // =================================

    if(missionStage === 1){


        // -----------------------------
        // 44 정답
        // -----------------------------

if(answer === "44"){

    hideNumberInput();

    // 44 정답 상태
    postCorrectProgress = 1;
    correctSceneProgress = 1;

    // 기존 미션 타이틀 제거
    missionTitle.classList.remove("show");

    // 새 미션 타이틀 표시
    setTimeout(()=>{

        showMissionTitle(
            `세 번째 순라 장소인<br>
            '영랑효공원 정자'로 가시오.`
        );

    },300);

    // 미션 타이틀과 동시에 첫 번째 대사 출력
    setTimeout(()=>{

        typeText(
            correctScenes[0]
        );

    },300);

    return;
}

        // -----------------------------
        // 37 특수 오답
        // -----------------------------

        if(answer === "37"){

            hideNumberInput();

            wrongAnswerCount++;


            showSpecialGlitch();


            setTimeout(()=>{

                typeText(
                    specialScene,
                    ()=>{

                        // 특수 대사 종료 후
                        // 다시 입력창
                        setTimeout(()=>{

                            showNumberInput();

                        },300);

                    }
                );

            },180);


            return;

        }


        // -----------------------------
        // 일반 오답
        // -----------------------------

        hideNumberInput();

        wrongAnswerCount++;

        showGlitchEffect();

        strongVibration();


        typeText(
`안전한 길이 맞는지
다시 생각해보자...`,
            ()=>{

                setTimeout(()=>{

                    showNumberInput();

                },300);

            }
        );


        return;

    }


    // =================================
    // 두 번째 입력
    // =================================

    if(missionStage === 2){


        // -----------------------------
        // 1799 정답
        // -----------------------------

        if(answer === "1799"){

            hideNumberInput();


            typeText(
                finalScene,
                ()=>{

                    setTimeout(()=>{

                        fadeOut(
                            "09_mission3.html"
                        );

                    },800);

                }
            );


            return;

        }


        // -----------------------------
        // 오답
        // -----------------------------

        hideNumberInput();

        wrongAnswerCount++;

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
// 페이지 로드
// ===============================

window.addEventListener("load",()=>{


    console.log(
        "Mission 2.5 Load"
    );


    // =============================
    // DOM 연결
    // =============================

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

    missionBgm =
        document.getElementById(
            "missionBgm"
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


    cautionImage =
        document.getElementById(
            "cautionImage"
        );


    // =============================
    // 초기 상태
    // =============================

    dialogBox.classList.remove(
        "show"
    );

    touchText.style.opacity = "0";

    missionTitle.classList.remove(
        "show"
    );

    numberInputBox.classList.remove(
        "show"
    );

    cautionImage.classList.remove(
        "show"
    );


    // =============================
    // 이전 버튼
    // =============================

    backButton.style.display =
        "block";


    backButton.addEventListener(
        "click",
        (e)=>{

            e.stopPropagation();

            fadeOut(
                "07_mission1.html"
            );

        }
    );


    // =============================
    // 규칙서
    // =============================

    ruleButton.classList.add(
        "show"
    );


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

            rulePopup.classList.remove(
                "show"
            );

            ruleOpen = false;

        }
    );


    // =============================
    // 입력 버튼
    // =============================

    inputButton.addEventListener(
        "click",
        (e)=>{

            e.stopPropagation();

            submitAnswer();

        }
    );


    // =============================
    // 엔터 입력
    // =============================

    numberInput.addEventListener(
        "keydown",
        (e)=>{

            if(e.key === "Enter"){

                e.preventDefault();

                submitAnswer();

            }

        }
    );


    // =============================
    // 화면 터치
    // =============================

    document.addEventListener(
        "click",
        ()=>{


            // 규칙서 열림
            if(ruleOpen) return;


            // 숫자 입력 중
            if(inputMode) return;


            // 타이핑 중
            if(typing) return;


            // =================================
            // 첫 번째 터치
            // =================================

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


            // =================================
            // 초기 대사 진행
            // =================================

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


            // =================================
            // 초기 대사 종료
            // =================================

            if(
                missionStage === 0
            ){

                missionStage = 1;


                showMissionTitle();


                setTimeout(()=>{

                    typeText(
                        firstMissionScene,
                        ()=>{

                            setTimeout(()=>{

                                showNumberInput();

                            },200);

                        }
                    );

                },900);


                return;

            }

// 두 번째 대사 + 입력창
if(
    missionStage === 1 &&
    postCorrectProgress === 1 &&
    correctSceneProgress === 1
){

    correctSceneProgress = 2;

    typeText(
        correctScenes[1],
        ()=>{

            setTimeout(()=>{

                missionStage = 2;

                showNumberInput();

            },300);

        }
    );

    return;
}
        }
    );


    // =============================
    // 초기화
    // =============================

    setTimeout(()=>{

        touchText.style.opacity =
            "1";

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
// 화면 크기 변경
// ===============================

window.addEventListener(
    "resize",
    positionDialog
);


// ===============================
// 페이지 이동
// ===============================

function fadeOut(url){

    const fade =
        document.getElementById(
            "fade"
        );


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