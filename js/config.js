// ===============================
// 순라의 밤 - 공통 설정
// ===============================

const DEV = true;


// ===============================
// 이미지 프리로드
// ===============================

const PRELOAD_IMAGES = {

    // 공통
    common: [

        "assets/handlight.png",
        "assets/rulePaper1.png",
        "assets/rulePaper2.png"

    ],


    // index
    index: [

        "assets/ghost.png",
        "assets/ghost2.png",
        "assets/child.png",
        "assets/horroeye.png"

    ],


    // mission0
    mission0: [

        "assets/background.png"

    ],


    // mission1
    mission1: [

        "assets/background_mission1.png",
        "assets/clue1.png",
        "assets/clue2.png",
        "assets/clue3.png"

    ],


    // mission2
    mission2: [

        "assets/background_mission2.png",
        "assets/child.png"

    ],


    // mission25
    mission25: [

        "assets/background_mission3.png"

    ],


    // mission3
    mission3: [

        "assets/background_mission3'.png",
        "assets/Bell.png",
        "assets/ghost2.png"

    ],


    // mission4
    mission4: [

        "assets/background_mission4.png"

    ],


    // mission5
    mission5: [

        "assets/background_mission5.png",
        "assets/background_gohome.png",

        "assets/child.png",
        "assets/card.png",
        "assets/caution.png",
        "assets/ghost2.png",
        "assets/rulebook2.png"

    ]

};

// ===============================
// 이미지 프리로드 함수
// ===============================

function preloadImages(list){

    if(!list || !list.length){

        return;

    }


    list.forEach(src => {

        const img =
            new Image();

        img.src = src;

    });

}

// ===============================
// 페이지별 이미지 프리로드
// ===============================

function preloadPage(pageName){

    // 공통 이미지

    preloadImages(
        PRELOAD_IMAGES.common
    );


    // 해당 페이지 이미지

    preloadImages(
        PRELOAD_IMAGES[pageName]
    );

}

// ===============================
// 공통 오디오 설정
// ===============================

const COMMON_AUDIO = {

    typing:
        "assets/typing_bgm2.mp3",

    incorrect:
        "assets/incorrect_bgm.mp3"

};


// ===============================
// 공통 오디오 객체
// ===============================

const typingBgm2 =
    new Audio(
        COMMON_AUDIO.typing
    );

const incorrectBgm =
    new Audio(
        COMMON_AUDIO.incorrect
    );


// ===============================
// 공통 오디오 설정
// ===============================

typingBgm2.loop = true;
typingBgm2.volume = 0.25;
typingBgm2.PlaybackRate = 0.85;

incorrectBgm.volume = 0.8;


// ===============================
// 대사 타이핑 BGM 시작
// ===============================

function startTypingBgm(){

    if(!typingBgm2){
        return;
    }

    typingBgm2.currentTime = 0;

    typingBgm2.play().catch(
        error => {

            console.log(
                "타이핑 BGM 재생 실패:",
                error
            );

        }
    );

}


// ===============================
// 대사 타이핑 BGM 정지
// ===============================

function stopTypingBgm(){

    if(!typingBgm2){
        return;
    }

    typingBgm2.pause();

    typingBgm2.currentTime = 0;

}


// ===============================
// 오답 사운드
// ===============================

function playIncorrectBgm(){

    if(!incorrectBgm){
        return;
    }

    // 기존 재생 중인 오답 BGM 초기화
    incorrectBgm.pause();

    incorrectBgm.currentTime = 0;

    // 기본 음량
    incorrectBgm.volume = 0.8;


    // 오답 BGM 재생
    incorrectBgm.play().catch(
        error => {

            console.log(
                "오답 BGM 재생 실패:",
                error
            );

        }
    );


    // =========================
    // 1.5초 후 정지
    // =========================

    setTimeout(()=>{

        incorrectBgm.pause();

        incorrectBgm.currentTime = 0;

        // 다음 오답을 위해 음량 복구
        incorrectBgm.volume = 0.8;

    },1500);

}

// ===============================
// 페이지 순서
// ===============================

const PAGE_ORDER = [

    "index",
    "prologue",
    "appointment",
    "waiting",
    "mission0",
    "mission1",
    "mission2",
    "mission25",
    "mission3",
    "mission4",
    "mission5"

];


// ===============================
// 현재 페이지 이름 찾기
// ===============================

function getCurrentPageName(){

    const file =
        location.pathname
        .split("/")
        .pop();


    const pageMap = {

        "index.html":
            "index",

        "02_prologue.html":
            "prologue",

        "03_appointment.html":
            "appointment",

        "04_waiting.html":
            "waiting",

        "05_mission0.html":
            "mission0",

        "06_mission1.html":
            "mission1",

        "07_mission2.html":
            "mission2",

        "08_mission25.html":
            "mission25",

        "09_mission3.html":
            "mission3",

        "10_mission4.html":
            "mission4",

        "11_mission5.html":
            "mission5"

    };


    return pageMap[file] || null;

}

// ===============================
// 현재 + 다음 페이지 프리로드
// ===============================

function preloadCurrentAndNext(){

    const current =
        getCurrentPageName();


    if(!current){

        return;

    }


    const currentIndex =
        PAGE_ORDER.indexOf(
            current
        );


    if(currentIndex === -1){

        return;

    }


    // 현재 페이지

    preloadPage(
        current
    );


    // 다음 페이지

    const nextPage =
        PAGE_ORDER[
            currentIndex + 1
        ];


    if(nextPage){

        preloadPage(
            nextPage
        );

    }

}

// ===============================
// 프리로드 실행
// ===============================

preloadCurrentAndNext();