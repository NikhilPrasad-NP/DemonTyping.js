let para = ["I am a good boy", "My name is nikhil prasad", "he stumbled into the home of a stranger while searching for mushrooms"]
let input = document.getElementById("input")
let paragraphElem = document.querySelector(".paragraph")
let maxtime = 10
let time = maxtime
let timer = null
let isTyping = false
let mistake = 0
let timespent = 0
let restartbutton = document.getElementById("restart")


let currentPara = "";
function randompara() {
    let randomizepara = Math.floor(Math.random() * para.length)
    currentPara = para[randomizepara];
    renderParagraph();
}
randompara();

function renderParagraph() {
    // Render the paragraph with colored spans based on input
    let inputText = input.value;
    let html = "";
    for (let i = 0; i < currentPara.length; i++) {
        let charClass = "";
        if (i < inputText.length) {
            if (inputText[i] === currentPara[i]) {
                charClass = "correct";
            } else {
                charClass = "incorrect";
            }
        } else {
            charClass = "untyped";
        }
        html += `<span class="${charClass}">${currentPara[i]}</span>`;
    }
    paragraphElem.innerHTML = html;
}



input.addEventListener("input", function () {
    if (!isTyping) {
        isTyping = true;
        startTimer();
    }
    mistakes();
    renderParagraph();
});


function startTimer() {
    timer = setInterval(function () {
        if (time > 0) {
            time--
            document.getElementById("time").innerText = time
            if (time <= 3) {
                document.getElementById("time").classList.add("pulse");
            } else {
                document.getElementById("time").classList.remove("pulse");
            }
        }
        else {
            clearInterval(timer)
            input.disabled = true
            document.getElementById("time").classList.remove("pulse");
            console.log("Time finished");
        }
        wordperminute()
        accuracy()
    }, 1000)
    // console.log(time);

}


function mistakes() {
    mistake = 0;
    let inputtext = input.value
    let paratext = document.querySelector(".paragraph").innerText
    for (let i = 0; i < inputtext.length; i++) {
        if (inputtext[i] !== paratext[i]) {
            mistake++
        }
    }
    document.getElementById("mistake").innerText = mistake
    // console.log(mistake)

}


function wordperminute() {
    let timespent = maxtime - time
    let correctchar = input.value.length - mistake
    let wpm = 0
    correctchar = Math.max(0, correctchar)
    if (timespent > 0) {
        wpm = ((correctchar / 5) / timespent) * 60
    }
    else {
        wpm = 0
    }
    document.getElementById("wpm").innerText = Math.floor(wpm)
    // console.log(wpm)
}


function accuracy() {
    let totaltyped = input.value.length
    let correctchar = totaltyped - mistake
    let acc = 0
    if (totaltyped === 0) {
        acc = 0
    }
    else {
        acc = (correctchar / totaltyped) * 100
    }
    document.getElementById("accuracy").innerText = Math.floor(acc)
    // console.log(acc)
}



restartbutton.addEventListener("click", function () {
    clearInterval(timer);
    time = maxtime;
    isTyping = false;
    mistake = 0;
    let acc = 0;
    let wpm = 0;
    input.value = "";
    input.disabled = false;
    document.getElementById("mistake").innerText = mistake;
    document.getElementById("accuracy").innerText = acc;
    document.getElementById("wpm").innerText = wpm;
    document.getElementById("time").innerText = time;
    document.getElementById("time").classList.remove("pulse");
    randompara();
});
