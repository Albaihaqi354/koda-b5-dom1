const container = document.createElement("div");
container.className = "container";
document.body.appendChild(container);

const calculator = document.createElement("div");
calculator.className = "calculator";
container.appendChild(calculator);

const display = document.createElement("div");
display.className = "display";
display.textContent = "0";
calculator.appendChild(display);

const layout = document.createElement("div");
layout.className = "layout";
calculator.appendChild(layout);

const scientific = document.createElement("div");
scientific.className = "scientific";
layout.appendChild(scientific);

const angleWrap = document.createElement("div");
angleWrap.className = "two-btn";
scientific.appendChild(angleWrap);

["Rad", "Deg"].forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "btn-join" + (i === 0 ? " active" : "");
    btn.textContent = text;
    angleWrap.appendChild(btn);
});

const ilmiahList = [
    "x!", "Inv", "sin", "ln", "π",
    "cos", "log", "e", "tan", "√",
    "Ans", "EXP", "xʸ"
];

ilmiahList.forEach(text => {
    const btn = document.createElement("button");
    btn.className = "btn ilmiah";
    btn.textContent = text;
    scientific.appendChild(btn);
});

const buttons = document.createElement("div");
buttons.className = "buttons";
layout.appendChild(buttons);

const buttonList = [
    { t: "(", o: true }, { t: ")", o: true }, { t: "%", o: true }, { t: "CE", o: true },
    { t: "7" }, { t: "8" }, { t: "9" }, { t: "/", o: true },
    { t: "4" }, { t: "5" }, { t: "6" }, { t: "x", o: true },
    { t: "1" }, { t: "2" }, { t: "3" }, { t: "-", o: true },
    { t: "0" }, { t: "." }, { t: "=" }, { t: "+", o: true }
];

buttonList.forEach(btn => {
    const el = document.createElement("button");
    el.className = "btn";
    if (btn.o) el.classList.add("operator");
    el.textContent = btn.t;
    buttons.appendChild(el);
});
