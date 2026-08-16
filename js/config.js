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