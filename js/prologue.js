const scenes=[

`1797년.

면천에 새로운 군수가 부임했다.

……`,

`긴 가뭄이 끝나고

사람들은 밤새 잔치를 벌였다.

……`,

`흥겨운 음악.

술과 고기.

……`,

`그리고... 환한 달빛에

모두가 시선을 빼앗긴 그날 밤.

……`,

`활짝 열린 성문으로...

그것들이 들어왔다. `,

`...
... `,

` "또... 사람이 사라졌습니다." `,

` "이대로는... 대책이 필요합니다." `,

`……`,

` "정녕... 어쩔 수 없는 것인가..." `,


`그날 이후,

군수의 명령으로

……`,

`야간 순라가 

시작되었다... `

];

const story=document.getElementById("story");

const next=document.getElementById("next");

const glitch=document.getElementById("glitch");

const redFlash=document.getElementById("redFlash");

const bgm = document.getElementById("bgm");

const savedTime = sessionStorage.getItem("bgmTime");

let index=0;

let typing=false;

let typingBgm;

typingBgm =
    document.getElementById(
        "typingBgm"
    );

let bgmStarted = false;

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

document.addEventListener("click",()=>{

    // 이미 프롤로그가 시작된 뒤에는 터치 무시
    if(index > 0 || typing) return;

    // =========================
    // 첫 터치에서 BGM 시작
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
                    "프롤로그 BGM 재생 실패:",
                    error
                );

            });

        }

    }

    // 첫 장면 시작
    showLine(scenes[index]);

    index++;

});

function showLine(text){

typing=true;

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


story.innerHTML = "";

const p=document.createElement("div");

p.className="line";

story.appendChild(p);

let i=0;

let speed=35;

// 성문 장면 시작 연출
if(text.includes("활짝 열린 성문으로")){

    speed = 18;

    // 강한 글리치
    glitch.classList.add("glitch");

    document.body.classList.add("shake");

    // 강한 진동
    strongVibration();


    setTimeout(()=>{

        glitch.classList.remove("glitch");
        document.body.classList.remove("shake");

    },400);

}

// '그것들이' 장면 시작
if(text.includes("그것들이")){

    speed = 90;

    // 타이핑 시작과 동시에 플래시
    redFlash.classList.add("redFlash");

    glitch.classList.add("glitch");

    document.body.classList.add("shake");

    document.body.classList.add("zoom");

    setTimeout(()=>{

        redFlash.classList.remove("redFlash");

        glitch.classList.remove("glitch");

        document.body.classList.remove("shake");

        document.body.classList.remove("zoom");

    },400);

}

function typeWriter(){

    p.innerHTML = text.substring(0, i).replace(/\n/g,"<br>");

    i++;

if(i >= text.length){

    typing = false;

    // 타이핑 BGM 정지
    if(typingBgm){

        typingBgm.pause();

        typingBgm.currentTime = 0;

    }

    // =========================
    // 자동 다음 장면
    // =========================

    setTimeout(()=>{

        // 모든 장면이 끝났으면 다음 페이지
        if(index >= scenes.length){

            fadeOut("03_appointment.html");

            return;

        }

        // 다음 장면 자동 출력
        showLine(scenes[index]);

        index++;

    }, 1500);

    return;

}

   let delay = speed;

// "그것들이 들어왔다." 연출
if(text.includes("그것들이 들어왔다.")){

    const current = text.charAt(i-1);

    switch(current){

        // "들,"
        case "들":
            delay = 180;
            break;

        // "어왔다"
        case "어":
            delay = 20;
            break;

        case "왔":
            delay = 20;
            break;

        case "다":
            delay = 80;
            break;

        case ".":
            delay = 500;

            redFlash.classList.add("redFlash");
            glitch.classList.add("glitch");
            document.body.classList.add("shake");

            setTimeout(()=>{

                redFlash.classList.remove("redFlash");
                glitch.classList.remove("glitch");
                document.body.classList.remove("shake");

            },350);

            break;

        default:
            delay = 35;

    }

}

// ------------------------------
// "야간 순라가 시작되었다." 연출
// ------------------------------
else if(text.includes("야간 순라가")){

    const current = text.charAt(i-1);

    if(current === "야" || current === "간"){

        delay = 180;

    }
    else if(
        current === "순" ||
        current === "라" ||
        current === "가"
    ){

        delay = 20;

    }
    else{

        delay = 35;

    }

}

setTimeout(typeWriter, delay);

}

typeWriter();

}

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