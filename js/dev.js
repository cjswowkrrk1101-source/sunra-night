// ===============================
// DEV MODE
// ===============================

document.addEventListener("DOMContentLoaded",()=>{

    if(!DEV) return;

    const backButton=document.getElementById("backButton");

    if(!backButton) return;

    backButton.style.display="block";

    const page = location.pathname.split("/").pop();

    const prevPage = {

        "index.html" : null,

        "02_prologue.html" : "index.html",

        "03_appointment.html" : "02_prologue.html",

        "04_waiting.html" : "03_appointment.html",

        "05_mission0.html" : "04_waiting.html",

        "06_mission1.html" : "05_mission0.html",

        "07_mission2.html" : "06_mission1.html",

        "08_mission25.html" : "07_mission2.html",

        "09_mission3.html" : "08_mission25.html",

        "10_mission4.html" : "09_mission3.html",

        "11_mission5.html" : "10_mission4.html",

        "12_ending.html" : "11_mission5.html"

    };

    if(!prevPage[page]){

        backButton.style.display="none";

        return;

    }

    backButton.addEventListener("click",(e)=>{

        e.stopPropagation();

        location.href = prevPage[page];

    });

});