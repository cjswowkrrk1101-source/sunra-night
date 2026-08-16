// ======================================
// 순라의 밤
// script.js
// PART 1
// ======================================

// ---------- DOM ----------

const fade = document.getElementById("fade");
const ghost = document.getElementById("ghost");
const child = document.getElementById("child");
const title = document.getElementById("title");
const touchText = document.getElementById("touchText");
const startButton = document.getElementById("startButton");
const bgm = document.getElementById("bgm");
const historyNotice = document.getElementById("historyNotice");

// ---------- 설정 ----------

const POS = {

    ghost: { x: 72, y: 74 },
    child: { x: 40, y: 78 }

};

const SETTING = {

    firstMin: 2000,
    firstMax: 4000,

    nextMin: 4000,
    nextMax: 9000,

    scareTime: 280

};

// 다음에 등장할 대상
let nextTarget = null;

// ---------- 위치 ----------

ghost.style.left = POS.ghost.x + "%";
ghost.style.top = POS.ghost.y + "%";

child.style.left = POS.child.x + "%";
child.style.top = POS.child.y + "%";

// ---------- 유틸 ----------

function rand(min, max) {

    return Math.floor(Math.random() * (max - min + 1)) + min;

}

// ---------- 글리치 ----------

function glitch(duration = 120) {

    document.body.classList.add("glitch");

    title.classList.add("titleGlitch");

    setTimeout(() => {

        document.body.classList.remove("glitch");
        title.classList.remove("titleGlitch");

    }, duration);

}

// ---------- 타이틀 미세 글리치 ----------

function titleGlitchOnce(){

    title.style.transform =
        `translateX(${rand(-2,2)}px)`;

    title.style.filter =
        "brightness(1.25) contrast(1.15)";

    setTimeout(()=>{

        title.style.transform = "";
        title.style.filter = "";

    },120);

}

// ---------- 흔들림 ----------

function shake() {

    document.body.classList.add("shake");

    setTimeout(() => {

        document.body.classList.remove("shake");

    }, 160);

}

// ---------- 등장 ----------

function scare(target){

    glitch();
    shake();

    // ===============================
    // 주변 배경 밝아짐
    // ===============================

    const scene =
        document.getElementById("scene");

    scene.classList.add("scareLight");


    // ===============================
    // 이미지 왜곡 시작
    // ===============================

    target.classList.remove("scaryAppear");

    // 애니메이션 강제 초기화
    void target.offsetWidth;

    target.classList.add("scaryAppear");


    // ===============================
    // 등장
    // ===============================

    target.style.opacity = "1";


    setTimeout(()=>{

        // ===============================
        // 사라짐
        // ===============================

        target.style.opacity = "0";


        // 배경 밝기 원래대로
        scene.classList.remove("scareLight");


        // 왜곡 효과 제거
        setTimeout(()=>{

            target.classList.remove("scaryAppear");

        },150);


    },SETTING.scareTime);

}

// ---------- 랜덤 등장 ----------

function randomScare(){

    scare(nextTarget);

    // 다음은 반대로 변경
    nextTarget = (nextTarget === ghost) ? child : ghost;

    nextScare();

}

// ---------- 다음 예약 ----------

function nextScare(){

    setTimeout(

        randomScare,

        rand(
            SETTING.nextMin,
            SETTING.nextMax
        )

    );

}

// ---------- 시작 ----------

window.addEventListener("load",()=>{

    fade.style.opacity="0";

});
// ======================================
// PART 2
// ======================================

// ---------- 타이틀 미세 글리치 ----------

setInterval(() => {

    if (Math.random() > 0.65) {

        title.style.transform =
            `translateX(${rand(-2,2)}px)`;

        title.style.filter =
            "brightness(1.25) contrast(1.15)";

        setTimeout(() => {

            title.style.transform = "";
            title.style.filter = "";

        }, 70);

    }

}, 2500);

// ---------- 화면 글리치 ----------

setInterval(() => {

    if (Math.random() > 0.8) {

        glitch();

    }

}, 6000);

// ---------- 시작 ----------

let started = false;

function saveBGMPosition(){

    sessionStorage.setItem(
        "bgmTime",
        bgm.currentTime
    );

}

function startPatrol() {

    if (started) return;

    started = true;

    // 프롤로그로 넘어가기 직전 현재 재생 위치 저장
    saveBGMPosition();

    transitionOut("02_prologue.html");

}
// ---------- 터치 ----------

let firstTouch = false;

document.addEventListener("click",()=>{

    if(firstTouch) return;

    firstTouch = true;

    bgm.play().catch(error => {

        console.log("BGM 재생 실패:", error);

    });

    touchText.style.display = "none";

    // 첫 터치에서 귀신 등장
    const target = Math.random() < 0.5 ? ghost : child;

// 첫 등장은 조금 더 강한 글리치
glitch(350);
shake();

setTimeout(()=>{

    scare(target);

},100);

// 다음에는 반대가 나오도록 저장
nextTarget = (target === ghost) ? child : ghost;

    // 귀신이 사라진 뒤 시작 버튼 표시
    setTimeout(()=>{

        startButton.classList.add("show");

        historyNotice.classList.add("show");

        setTimeout(()=>{

    randomScare();

},1000);

    },250);

});

// ---------- 시작 버튼 ----------

startButton.addEventListener("click",(e)=>{

    // document 클릭 이벤트가 같이 실행되지 않게
    e.stopPropagation();

    startPatrol();

});


// ---------- 디버그 ----------

window.POS = POS;
window.SETTING = SETTING;

// ===============================
// Pixel Transition
// ===============================

const transition =
    document.getElementById("pixelTransition");

const COL = 30;
const ROW = 46;

function buildTransition(){

    transition.innerHTML = "";

    transition.style.visibility = "visible";

    for(let i=0;i<COL*ROW;i++){

        const div=document.createElement("div");

        div.className="pixel";

        transition.appendChild(div);

    }

}

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=[array[j],array[i]];

    }

}

function centerOrder(pixels){

    const ordered = [];

    pixels.forEach((pixel,index)=>{

        const x = index % COL;
        const y = Math.floor(index / COL);

        const cx = (COL - 1) / 2;
        const cy = (ROW - 1) / 2;

        const distance = Math.hypot(x - cx, y - cy);

        ordered.push({
            pixel,
            distance
        });

    });

    ordered.sort((a,b)=>a.distance-b.distance);

    return ordered.map(v=>v.pixel);

}

function transitionOut(url){

    glitch();

    buildTransition();

   const pixels = centerOrder(
    [...document.querySelectorAll(".pixel")]
);

    pixels.forEach((pixel,index)=>{

        setTimeout(()=>{

           pixel.style.opacity=1;

pixel.style.transform="scale(1.08)";

setTimeout(()=>{

    pixel.style.transform="scale(.92)";

},60);

        },index*1.5);

    });

    setTimeout(()=>{

        location.href=url;

    },pixels.length*1.4+180);

}
window.addEventListener("load",()=>{

    if(!transition) return;

    transition.style.visibility = "hidden";

});