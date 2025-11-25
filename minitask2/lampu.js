const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

function setLight(color) {
    red.style.opacity = "0.1";
    yellow.style.opacity = "0.1";
    green.style.opacity = "0.1";

    if (color === "red") red.style.opacity = "5";
    if (color === "yellow") yellow.style.opacity = "5";
    if (color === "green") green.style.opacity = "5";
}

function startTrafficLight() {
    setLight("red");
    setTimeout(() => {
        setLight("yellow");
        setTimeout(() => {
            setLight("green");
            setTimeout(() => {
                startTrafficLight();
            }, 3000);
        }, 2000);
    }, 3000);
}

startTrafficLight();