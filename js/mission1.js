// ===============================
// Mission 1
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

let missionBgm;
let eyeBgm;

let rulePopup;
let rulePage1;
let rulePage2;

let prevRule;
let nextRule;
let closeRule;

let missionTitle;
let missionPlace;

let missionButtons;
let missionButton1;
let missionButton2;
let missionButton3;

let cluePopup;
let clueContent;
let closeClue;

let numberInputBox;
let numberInput;
let inputButton;


// ===============================
// 상태
// ===============================

let introFinished = false;

let ruleOpen = false;
let clueOpen = false;

let typing = false;
let firstTouch = false;

let currentScene = 0;


// ===============================
// 미션 상태
// ===============================

// 0 = 아직 미션 시작 전
// 1 = 269 암호 입력
// 2 = 다음 장소 표식 16 입력
// 3 = 완료

let missionStage = 0;

let answerSubmitted = false;

let wrongAnswerCount = 0;


// ===============================
// 대사
// ===============================

const scenes = [

    // 0
    `(어두운 대나무 숲의 입구가 보인다)`,

    // 1
    `정말...
    이 안으로 들어가도 되는 걸까...?`,

    // 2
    `들어가기 전에...
규칙을 잘 기억하고 있는지 점검해 보자...`

];

// ===============================
// 미션 완료 후 대사
// ===============================

const missionScenes = [

    // 암호 정답 직후
    `규칙서의 내용을
    어기지 않도록 조심하자...`,

    // 두 번째 장소 안내
`(표식을 찾아 야간 순라첩에
표식에 적힌 번호를 입력하세요)`

];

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
        touchRect.top - dialog.offsetHeight - gap;

    dialog.style.top = top + "px";

    // 기존 구조에서는 bottom을 사용하고 있으므로
    // 현재 CSS 위치를 그대로 사용한다.
    //
    // 필요할 경우 여기서 별도 위치 조정 가능.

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

            touchText.style.opacity = "1";


            if(callback){

                callback();

            }

            return;

        }


        i++;

        setTimeout(type, 70);

    }


    type();

}


// ===============================
// 미션 타이틀
// ===============================

function showMissionTitle(text){

    missionTitle.innerHTML = text;

    missionTitle.classList.remove("show");

    // 애니메이션 재실행
    void missionTitle.offsetWidth;

    missionTitle.classList.add("show");

}

// ===============================
// 미션 버튼 표시
// ===============================

function showMissionButtons(){

    missionButtons.classList.add("show");

}


// ===============================
// 미션 버튼 숨김
// ===============================

function hideMissionButtons(){

    missionButtons.classList.remove("show");

}


// ===============================
// 문제 팝업
// ===============================

function showClue(number){

    if(clueOpen) return;

    clueOpen = true;

    clueContent.innerHTML = "";


    // =========================
    // 이미지 묶음
    // =========================

    const imageWrap =
        document.createElement("div");

    imageWrap.className =
        "clueImageWrap";


    // =========================
    // 이미지
    // =========================

    const image =
        document.createElement("img");

    image.src =
        clueImages[number];

    image.alt =
        "규칙 힌트";

    image.className =
        "clueImage";


    imageWrap.appendChild(image);


    // =========================
    // 빨간 레이어
    // =========================

    const redFlash =
        document.createElement("div");

    redFlash.className =
        "clueRedFlash";


    imageWrap.appendChild(redFlash);


    clueContent.appendChild(imageWrap);


    // =========================
    // 팝업 등장
    // =========================

    cluePopup.classList.add("show");


    // =========================
    // 깜짝 확대
    // =========================

    setTimeout(()=>{

        image.classList.add("glitchZoom");

        redFlash.style.animation =
            "clueRedFlash 0.4s ease-out";


        setTimeout(()=>{

            image.classList.remove("glitchZoom");

        },600);

    },150);

}


// ===============================
// 문제 팝업 닫기
// ===============================

function closeCluePopup(){

    cluePopup.classList.remove("show");

    clueOpen = false;

}


// ===============================
// 숫자 입력창 표시
// ===============================

function showNumberInput(){

    inputMode = true;

    // =========================
    // 미션 단계에 따라 입력칸 변경
    // =========================

    if(missionStage === 1){

        numberInput.maxLength = 3;

        numberInput.placeholder = "_ _ _";

    }

    else if(missionStage === 2){

        numberInput.maxLength = 4;

        numberInput.placeholder = "_ _ _ _";

    }


    numberInputBox.classList.add("show");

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
// 글리치 효과
// ===============================

function showGlitchEffect(){

    const scene =
        document.getElementById("scene");


    console.log("MISSION 1 GLITCH");


    scene.classList.remove("glitch");


    void scene.offsetWidth;


    scene.classList.add("glitch");


    setTimeout(()=>{

        scene.classList.remove("glitch");

    },600);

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
// 암호 입력 처리
// ===============================

function submitAnswer(){

    const answer =
        numberInput.value.trim();


    // =========================
    // 아무것도 입력하지 않음
    // =========================

    if(answer === ""){

        numberInput.focus();

        return;

    }


    // ==================================
    // 1단계 : 첫 번째 암호 269
    // ==================================

    if(missionStage === 1){

if(answer === "269"){

    answerSubmitted = true;

    hideNumberInput();

    hideMissionButtons();


    // =========================
    // 첫 번째 미션 타이틀 숨기기
    // =========================

    missionTitle.classList.remove("show");
    missionTitle.style.opacity = "0";


    // =========================
    // 정답 나레이션
    // =========================

    typeText(
        missionScenes[0],
        ()=>{

            // =========================
            // 2단계로 변경
            // =========================

            missionStage = 2;


            // =========================
            // 기존과 같은 타이밍에
            // 다음 장소 안내 타이틀 등장
            // =========================

            showMissionTitle(
                `두 번째 순라 장소인<br>
                '대숲바람길 담벼락'으로 가시오.`
            );


            // =========================
            // 다음 장소 안내 대사
            // =========================

            setTimeout(()=>{

                typeText(
                    missionScenes[1],
                    ()=>{

                        setTimeout(()=>{

                            showNumberInput();

                        },300);

                    }
                );

            },1200);

        }
    );


    return;

}

        // ==================================
        // 1단계 : 오답
        // ==================================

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
    // 2단계 : 다음 장소 표식 16
    // ==================================

    if(missionStage === 2){

        if(answer === "1780"){

            answerSubmitted = true;

            hideNumberInput();

            typeText(
                "두 번째 장소에 도착한 것 같다...",
                ()=>{

                    setTimeout(()=>{

                        fadeOut(
                            "07_mission2.html"
                        );

                    },800);

                }
            );


            return;

        }


        // ==================================
        // 2단계 : 오답
        // ==================================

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
// 입력 모드 상태
// ===============================

let inputMode = false;

// ===============================
// 문제 이미지
// ===============================
//
// 실제 이미지를 만들면
// 아래 파일명만 맞춰주면 됨.
//
// ① → clue1.png
// ② → clue2.png
// ③ → clue3.png
// ===============================

const clueImages = {

    1: "assets/clue1.png",

    2: "assets/clue2.png",

    3: "assets/clue3.png"

};


// ===============================
// 문제 팝업 표시
// ===============================

function showClue(number){

    if(clueOpen) return;

    clueOpen = true;


    // 기존 내용 제거
    clueContent.innerHTML = "";


    // 이미지 생성
    const image =
        document.createElement("img");


    image.src =
        clueImages[number];


    image.alt =
        "규칙 힌트";


    image.className =
        "clueImage";

        setTimeout(()=>{

        image.classList.add("glitchZoom");

        setTimeout(()=>{

        image.classList.remove("glitchZoom");

        },600);

        },150);


    clueContent.appendChild(image);


    cluePopup.classList.add("show");

}


// ===============================
// 문제 팝업 닫기
// ===============================

function closeCluePopup(){

    cluePopup.classList.remove("show");

    clueOpen = false;

}


// ===============================
// 미션 버튼 잠금
// ===============================

function disableMissionButtons(){

    missionButtons.classList.remove("show");

}


// ===============================
// 미션 버튼 활성화
// ===============================

function enableMissionButtons(){

    missionButtons.classList.add("show");

}


// ===============================
// 페이지 로드
// ===============================

window.addEventListener("load",()=>{

    console.log("Mission1 Load");


    // ==========================
    // DOM
    // ==========================

    missionBgm =
    document.getElementById("missionBgm");

    background =
        document.getElementById("background");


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


    missionPlace =
        document.getElementById("missionPlace");


    missionButtons =
        document.getElementById("missionButtons");


    missionButton1 =
        document.getElementById("missionButton1");


    missionButton2 =
        document.getElementById("missionButton2");


    missionButton3 =
        document.getElementById("missionButton3");


    cluePopup =
        document.getElementById("cluePopup");


    clueContent =
        document.getElementById("clueContent");


    closeClue =
        document.getElementById("closeClue");


    numberInputBox =
        document.getElementById("numberInputBox");


    numberInput =
        document.getElementById("numberInput");


    inputButton =
        document.getElementById("inputButton");


    // ==========================
    // 초기 상태
    // ==========================

    dialogBox.classList.remove("show");


    touchText.style.opacity = "0";


    missionButtons.classList.remove("show");


    numberInputBox.classList.remove("show");


    cluePopup.classList.remove("show");


    rulePopup.classList.remove("show");


    // 미션 타이틀은 처음에는 숨김
    missionTitle.classList.remove("show");


    // ==========================
    // 이전 버튼
    // ==========================

    backButton.style.display = "block";


    backButton.addEventListener("click",(e)=>{

        e.stopPropagation();

        fadeOut(
            "05_mission0.html"
        );

    });


    // ==========================
    // 규칙서
    // ==========================

    ruleButton.classList.add("show");


    ruleButton.addEventListener("click",(e)=>{

        e.stopPropagation();


        // 항상 첫 페이지부터
        rulePage1.style.display = "block";

        rulePage2.style.display = "none";


        prevRule.style.display = "none";

        nextRule.style.display = "block";

        closeRule.style.display = "none";


        rulePopup.classList.add("show");

        ruleOpen = true;

    });


    // ==========================
    // 규칙서 다음
    // ==========================

    nextRule.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePage1.style.display = "none";

        rulePage2.style.display = "block";


        nextRule.style.display = "none";

        prevRule.style.display = "block";

        closeRule.style.display = "block";

    });


    // ==========================
    // 규칙서 이전
    // ==========================

    prevRule.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePage1.style.display = "block";

        rulePage2.style.display = "none";


        prevRule.style.display = "none";

        nextRule.style.display = "block";

        closeRule.style.display = "none";

    });


    // ==========================
    // 규칙서 닫기
    // ==========================

    closeRule.addEventListener("click",(e)=>{

        e.stopPropagation();


        rulePopup.classList.remove("show");

        ruleOpen = false;

    });


    // ==========================
    // 미션 버튼 ①
    // ==========================

    missionButton1.addEventListener("click",(e)=>{

        e.stopPropagation();


        if(typing) return;

        if(ruleOpen) return;


        showClue(1);

    });


    // ==========================
    // 미션 버튼 ②
    // ==========================

    missionButton2.addEventListener("click",(e)=>{

        e.stopPropagation();


        if(typing) return;

        if(ruleOpen) return;


        showClue(2);

    });


    // ==========================
    // 미션 버튼 ③
    // ==========================

    missionButton3.addEventListener("click",(e)=>{

        e.stopPropagation();


        if(typing) return;

        if(ruleOpen) return;


        showClue(3);

    });


    // ==========================
    // 문제 팝업 닫기
    // ==========================

    closeClue.addEventListener("click",(e)=>{

        e.stopPropagation();


        closeCluePopup();

    });


    // ==========================
    // 팝업 내부 클릭
    // ==========================

    cluePopup.addEventListener("click",(e)=>{

        e.stopPropagation();

    });


    // ==========================
    // 입력 버튼
    // ==========================

    inputButton.addEventListener("click",(e)=>{

        e.stopPropagation();


        console.log(
            "Mission1 입력:",
            numberInput.value
        );


        submitAnswer();

    });


    // ==========================
    // 입력창 엔터
    // ==========================

    numberInput.addEventListener("keydown",(e)=>{

        if(e.key === "Enter"){

            e.preventDefault();

            submitAnswer();

        }

    });


    // ==========================
    // 화면 터치 → 대사 진행
    // ==========================

    document.addEventListener("click",()=>{

        console.log(
            "MISSION1 CLICK",
            "intro:", introFinished,
            "rule:", ruleOpen,
            "clue:", clueOpen,
            "typing:", typing,
            "input:", inputMode,
            "stage:", missionStage,
            "scene:", currentScene
        );


        // 검은 인트로가 있다면
        if(!introFinished) return;


        // 규칙서가 열려 있으면
        if(ruleOpen) return;


        // 문제 팝업이 열려 있으면
        if(clueOpen) return;


        // 숫자 입력 중이면
        if(inputMode) return;


        // 타이핑 중이면
        if(typing) return;


        // ==========================
        // 첫 번째 터치
        // ==========================

if(!firstTouch){

    firstTouch = true;

    startMissionBgm();

    dialogBox.classList.add("show");

    positionDialog();

    typeText(
        scenes[currentScene]
    );

    currentScene++;

    return;

}


        // ==========================
        // 일반 대사 진행
        // ==========================

        if(currentScene < scenes.length){

            typeText(
                scenes[currentScene]
            );


            currentScene++;


            return;

        }


        // ==========================
        // 대사 종료
        // ==========================

if(
    currentScene >= scenes.length &&
    missionStage === 0
){

    missionStage = 1;

    // =========================
    // 미션 타이틀 등장
    // =========================

    showMissionTitle(
        "세 장의 사진에 담긴 의미를 해석하자"
    );


    // =========================
    // ① ② ③ 사진 버튼 등장
    // =========================

    enableMissionButtons();


    // =========================
    // 미션 안내 대사
    // =========================

    setTimeout(()=>{

        typeText(
            `(버튼을 눌러 세 장의 사진을 
            확인할 수 있습니다)`,
            ()=>{

                setTimeout(()=>{

                    showNumberInput();

                },300);

            }
        );

    },300);

    return;
}
    });


    // ==========================
    // 초기 터치 안내
    // ==========================

    setTimeout(()=>{

        introFinished = true;

        touchText.style.opacity = "1";

    },500);


    // ==========================
    // 위치
    // ==========================

    positionDialog();

});

// ===============================
// 페이지 이동 페이드
// ===============================

function fadeOut(url){

    const fade =
        document.getElementById("fade");


    if(!fade){

        window.location.href = url;

        return;

    }


    fade.style.opacity = "1";


    setTimeout(()=>{

        window.location.href = url;

    },1200);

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

window.addEventListener("resize", positionDialog);
