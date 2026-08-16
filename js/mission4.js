// ===============================
// Mission 4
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

let recordButton;
let recordPopup;
let closeRecord;

let numberInputBox;
let numberInput;
let inputButton;
let missionBgm;
let woodcrashBgm;
let jumpScare;

// ===============================
// 상태
// ===============================

let ruleOpen = false;
let recordOpen = false;

let typing = false;
let firstTouch = false;

let currentScene = 0;
let missionSceneIndex = 0;

// ===============================
// 미션 상태
// ===============================

// 0 = 기본 대사
// 1 = 호패 번호 1783
// 2 = 군자정 표식 1800
// 3 = 완료

let missionStage = 0;

let answerSubmitted = false;

let wrongAnswerCount = 0;

let inputMode = false;


// ===============================
// 기본 대사
// ===============================

const scenes = [

    // 0
    `(우물 천장에 피가 묻은 호패가 달려 있다)`,

    // 1
    `순라자들의 이름인 걸까...?`,

    // 2
    `(버튼을 눌러 기록을 확인하자)`,

    // 4
    `사라진 순라자의 호패는
    회수하는 게 좋을 것 같다...`

];

// ===============================
// 1783 정답 이후 대사
// ===============================

const missionScenes = [

`(표식을 찾아 야간 순라첩에
표식에 적힌 번호를 입력하자)`

];

// ===============================
// 마지막 미션 완료 후
// ===============================

const finalScene =

    `마지막 순라장소에
    도착한 것 같다...`;


// ===============================
// 대화창 위치
// ===============================

function positionDialog(){

    const dialog =
        document.getElementById(
            "dialogBox"
        );

    const touch =
        document.getElementById(
            "touchText"
        );

    if(!dialog || !touch){

        return;

    }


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

    typing = true;
    startTypingBgm()


    dialogText.innerHTML = "";

    touchText.style.opacity = "0";


    let i = 0;


    function type(){

        dialogText.innerHTML =

            text
                .substring(0, i + 1)
                .replace(
                    /\n/g,
                    "<br>"
                );


        if(i >= text.length){

    typing = false;
    stopTypingBgm()

    if(
    text === scenes[0]
){
    
    setTimeout(()=>{

        playCardJumpScare();

    },200);

}

    touchText.style.opacity = "1";


    // =========================
    // "순라자들의 이름인 걸까...?"
    // 대사가 끝난 후 기록 버튼 등장
    // =========================

    if(
        text === scenes[1]
    ){

        setTimeout(()=>{

            recordButton.classList.add(
                "show"
            );

        },300);

    }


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


    // =========================
    // 미션 단계별 입력칸
    // =========================

    if(
        missionStage === 1
    ){

        numberInput.maxLength = 4;

        numberInput.placeholder =
            "_ _ _ _";

    }


    else if(
        missionStage === 2
    ){

        numberInput.maxLength = 4;

        numberInput.placeholder =
            "_ _ _ _";

    }


    numberInputBox.classList.add(
        "show"
    );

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

    if(
        navigator.vibrate
    ){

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
// 카드 점프 스케어
// ===============================

function playCardJumpScare(){

    if(!jumpScare){

        return;

    }


    // 기존 애니메이션 초기화

    jumpScare.classList.remove(
        "show"
    );


    void jumpScare.offsetWidth;


    // 이미지 표시

    jumpScare.classList.add(
        "show"
    );


    // 진동

    strongVibration();


    // woodcrash 재생

    if(woodcrashBgm){

        woodcrashBgm.currentTime = 0;

        woodcrashBgm.play().catch(error => {

            console.log(
                "woodcrash 재생 실패:",
                error
            );

        });

    }

}


// ===============================
// 입력 처리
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


    // ==================================
    // 1단계 : 호패 번호 1783
    // ==================================

    if(
        missionStage === 1
    ){

        // 정답
if(
    answer === "1783"
){

    answerSubmitted = true;


    // =========================
    // 입력창 숨기기
    // =========================

    hideNumberInput();


    // =========================
    // 기록 버튼 숨기기
    // =========================

    recordButton.classList.remove("show");

    recordPopup.classList.remove("show");

    recordOpen = false;


    // =========================
    // 기존 미션 타이틀 제거
    // =========================

    hideMissionTitle();


    // =========================
    // 다음 미션 단계
    // =========================

    missionStage = 2;

    missionSceneIndex = 0;


    // =========================
    // 새 미션 타이틀
    // =========================

    setTimeout(()=>{

        missionTitle.innerHTML =

            `마지막 순라 장소인

            <span id="missionPlace">
            <br>'군자정'
            </span>

            으로 가시오.`;


        showMissionTitle();


        // =========================
        // 타이틀과 함께 자동 출력
        // =========================

        typeText(

`이제는...
끝이 보이는 것 같다...`

        );


    },500);


    return;
}

        // =========================
        // 오답
        // =========================

        wrongAnswerCount++;


        hideNumberInput();


        showGlitchEffect();


        strongVibration();


        typeText(
            "조금 더 생각해 보자...",
            ()=>{

                setTimeout(()=>{

                    showNumberInput();

                },300);

            }
        );


        return;

    }


    // ==================================
    // 2단계 : 표식 번호 1800
    // ==================================

    if(
        missionStage === 2
    ){

        // 정답
        if(
            answer === "1800"
        ){

            answerSubmitted = true;


            hideNumberInput();


            typeText(
                finalScene,
                ()=>{

                    setTimeout(()=>{

                        fadeOut(
                            "11_mission5.html"
                        );

                    },800);

                }
            );


            return;

        }


        // =========================
        // 오답
        // =========================

        wrongAnswerCount++;


        hideNumberInput();


        showGlitchEffect();


        strongVibration();


        typeText(
            "아무래도 무언가 잘못된 것 같다...",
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

window.addEventListener(
    "load",
    ()=>{

        console.log(
            "Mission4 Load"
        );


        // =========================
        // DOM 연결
        // =========================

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


        recordButton =
            document.getElementById(
                "recordButton"
            );


        recordPopup =
            document.getElementById(
                "recordPopup"
            );


        closeRecord =
            document.getElementById(
                "closeRecord"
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

            missionBgm =
            document.getElementById(
                "missionBgm"
            );

            woodcrashBgm =
    document.getElementById(
        "woodcrashBgm"
    );

        jumpScare =
        document.getElementById(
        "jumpScare"
    );

        // =========================
        // 초기 상태
        // =========================

        dialogBox.classList.remove(
            "show"
        );


        touchText.style.opacity =
            "0";


        numberInputBox.classList.remove(
            "show"
        );


        rulePopup.classList.remove(
            "show"
        );


        recordPopup.classList.remove(
            "show"
        );


        missionTitle.classList.remove(
            "show"
        );

        recordButton.classList.remove(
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
                    "09_mission3.html"
                );

            }
        );


        // =========================
        // 규칙서
        // =========================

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


        // =========================
        // 규칙서 다음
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
        // 규칙서 이전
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
        // 규칙서 닫기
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


        // =========================
        // 기록 버튼
        // =========================

        recordButton.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();


                if(typing) return;


                recordPopup.classList.add(
                    "show"
                );


                recordOpen = true;

            }
        );


        // =========================
        // 기록 팝업 닫기
        // =========================

        closeRecord.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();


                recordPopup.classList.remove(
                    "show"
                );


                recordOpen = false;

            }
        );


        // =========================
        // 기록 팝업 내부 클릭
        // =========================

        recordPopup.addEventListener(
            "click",
            (e)=>{

                e.stopPropagation();

            }
        );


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
        // 입력창 Enter
        // =========================

        numberInput.addEventListener(
            "keydown",
            (e)=>{

                if(
                    e.key === "Enter"
                ){

                    e.preventDefault();


                    submitAnswer();

                }

            }
        );


        // =========================
        // 화면 터치 → 대사 진행
        // =========================

        document.addEventListener(
            "click",
            ()=>{

                // 규칙서 열림
                if(ruleOpen) return;


                // 기록 팝업 열림
                if(recordOpen) return;


                // 입력 중
                if(inputMode) return;


                // 타이핑 중
                if(typing) return;


                // =========================
                // 첫 번째 터치
                // =========================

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


                // =========================
                // 일반 대사 진행
                // =========================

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

// =========================
// 1783 정답 이후
// 화면 터치로 다음 대사 진행
// =========================

if(
    missionStage === 2 &&
    missionSceneIndex <
    missionScenes.length
){

    typeText(

        missionScenes[
            missionSceneIndex
        ],

        ()=>{

            // =========================
            // 표식 안내 대사가 끝나면
            // 입력창 표시
            // =========================

            setTimeout(()=>{

                showNumberInput();

            },300);

        }

    );


    missionSceneIndex++;

    return;

}

// =========================
// 기본 대사 종료
// =========================

if(
currentScene >=
scenes.length &&
missionStage === 0
){

    missionStage = 1;


    // 미션 타이틀 등장
    showMissionTitle();


    // 타이틀 이후
    // 문제 대사 출력

    setTimeout(()=>{

    typeText(
    `규칙을 어긴 순라자들은
    돌아오지 못했다고 한다...`,
                            ()=>{

                                setTimeout(()=>{

                                    showNumberInput();

                                },300);

                            }
                        );

                    },1000);


                    return;

                }

            }
        );


        // =========================
        // 초기 터치 안내
        // =========================

        setTimeout(()=>{

            touchText.style.opacity =
                "1";

        },500);

        startMissionBgm();

        document.addEventListener(
        "pointerdown",
        startMissionBgm,
        { once: true }
);

        // =========================
        // 위치
        // =========================

        positionDialog();

    }
);


// ===============================
// 페이지 이동 페이드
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


    fade.style.opacity =
        "1";


    setTimeout(()=>{

        window.location.href =
            url;

    },1200);

}


// ===============================
// 화면 크기 변경
// ===============================

window.addEventListener(
    "resize",
    positionDialog
);