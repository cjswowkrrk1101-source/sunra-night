// =======================
// BGM
// =======================

const bgm =
    document.getElementById("bgm");

const savedTime =
    sessionStorage.getItem("bgmTime");

let bgmStarted = false;

let ruleButton;

let rulePopup;
let rulePage1;
let rulePage2;

let prevRule;
let nextRule;

let closeRule;
let startButton;
let backButton;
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

    document.getElementById("touchText").style.opacity = "1";

    return;

}

        i++;

        setTimeout(type,70);

    }

    type();

}

const scenes = [

`야간 순라첩은 귀하의 
무사한 야간 순라를 위해 제작되었습니다.`,

`야간 순라첩을 이용해 면천읍성의
이상현상을 순찰하세요.`,

`부디, 마지막까지 규칙을 잊지 마시길...`

];

let currentScene = 0;
let typing = false;
let firstTouch = false;

window.addEventListener("load",()=>{

console.log("waiting load");

    document.getElementById("fade").style.opacity = "0";

    const dialog = document.getElementById("dialogBox");
    const touch = document.getElementById("touchText");
    const dialogText = document.getElementById("dialogText");
    ruleButton = document.getElementById("ruleButton");
    rulePopup = document.getElementById("rulePopup");
    rulePage1 = document.getElementById("rulePage1");
    rulePage2 = document.getElementById("rulePage2");
    prevRule = document.getElementById("prevRule");
    nextRule = document.getElementById("nextRule");
    closeRule = document.getElementById("closeRule");
    startButton = document.getElementById("startButton");
    backButton = document.getElementById("backButton");
   
    // 처음에는 대사창과 안내문 숨김
dialog.classList.remove("show");

touch.style.opacity = "0";

positionDialog();

backButton.style.display="block";    
ruleButton.classList.add("show");

    document.addEventListener("click",()=>{

        console.log("화면 클릭");

        if(ruleOpen) return;

        // 타이핑 중에는 클릭 무시
        if(typing) return;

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
                    "웨이팅 BGM 재생 실패:",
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

document.getElementById("touchText").style.opacity = "0";

// 대사창 숨기기
document.getElementById("dialogBox").classList.remove("show");

setTimeout(()=>{

    startButton.classList.add("show");

    document
        .getElementById("startNotice")
        .classList.add("show");

},500);

return;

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

startButton.addEventListener("click",()=>{

    fadeOut("05_mission0.html");

});

backButton.addEventListener("click",()=>{

    fadeOut("03_appointment.html");

});

});

window.addEventListener("resize", positionDialog);

function randomFlash(){

    const delay =

        Math.random()*7000 + 6000;

    setTimeout(()=>{

        document.body.classList.add("flash");

        setTimeout(()=>{

            document.body.classList.remove("flash");

        },80);

        randomFlash();

    },delay);

}

randomFlash();

function fadeOut(url){

    const fade =
        document.getElementById("fade");


    // =========================
    // BGM 페이드아웃
    // =========================

    if(bgm){

        const fadeDuration = 1200;
        const startVolume = bgm.volume;

        const startTime =
            performance.now();


        function fadeMusic(currentTime){

            const elapsed =
                currentTime - startTime;

            const progress =
                Math.min(
                    elapsed / fadeDuration,
                    1
                );


            bgm.volume =
                startVolume * (1 - progress);


            if(progress < 1){

                requestAnimationFrame(
                    fadeMusic
                );

            }
            else{

                bgm.pause();

                bgm.currentTime = 0;

                bgm.volume = startVolume;

            }

        }


        requestAnimationFrame(
            fadeMusic
        );

    }


    // =========================
    // 화면 페이드
    // =========================

    fade.style.opacity = "1";


    // 음악과 화면 페이드가
    // 동시에 진행된 후 이동
    setTimeout(()=>{

        // 이후 페이지에서는
        // BGM을 이어가지 않음

        sessionStorage.removeItem(
            "bgmTime"
        );


        window.location.href = url;

    },1200);

}
