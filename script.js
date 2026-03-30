let red = document.getElementById('stopButton');
let yellow = document.getElementById('readyButton');
let green = document.getElementById('goButton');
let light1 = document.getElementById('stopLight');
let light2 = document.getElementById('readyLight');
let light3 = document.getElementById('goLight');


function resetLights() {
    document.getElementById("stopLight").classList.remove("active-red");
    document.getElementById("readyLight").classList.remove("active-yellow");
    document.getElementById("goLight").classList.remove("active-green");
}

// function resetButton() {
//     red.style.backgroundColor = "#4b5069";
//     light1.style.backgroundColor = "#4b5069";
//     yellow.style.backgroundColor = "#4b5069";
//     light2.style.backgroundColor = "#4b5069";
//     green.style.backgroundColor = "#4b5069";
//     light3.style.backgroundColor = "#4b5069";

// }



function stop() {
    resetLights();
    document.getElementById("stopLight").classList.add("active-red");
}

function ready() {
    resetLights();
    document.getElementById("readyLight").classList.add("active-yellow");
}

function go() {
    resetLights();
    document.getElementById("goLight").classList.add("active-green");
}