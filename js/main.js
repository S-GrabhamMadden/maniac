var speed = 50;
var typeWriterQueue = [];
var isTyping = false;

function typeWriter(txt) {
    const line = document.createElement("p");
    document.getElementById("transcript").appendChild(line);
    return new Promise(function(resolve) {
        typeWriterQueue.push({ txt, line, resolve });
        writeNextMessage();
    });
}

function writeNextMessage() {
    if (isTyping || typeWriterQueue.length === 0) {
        return;
    }

    isTyping = true;
    const { txt, line, resolve } = typeWriterQueue.shift();
    let i = 0;

    function writeNextCharacter() {
        if (i < txt.length) {
            line.textContent += txt.charAt(i);
            i++;
            if (i < txt.length) {
                setTimeout(writeNextCharacter, speed);
                return;
            }
        }

        isTyping = false;
        resolve();
        writeNextMessage();
    }

    writeNextCharacter();
}

document.addEventListener("DOMContentLoaded", () => {
    typeWriter("?: Zkr dp L?");

    var correctAnswer = "PDQLDF";
    var stage = 1;

    const form1 = document.getElementById("form1");
    const input1 = document.getElementById("input1");
    const disconnectedMessage = document.querySelector(".disconnected");

    function normalizeAnswer(answer) {
        return answer.trim().replace(/\s+/g, " ").toLowerCase();
    }

    form1.addEventListener("submit", function(event) {
        event.preventDefault();
        const userInput = input1.value;
        const isCorrect = normalizeAnswer(userInput) === normalizeAnswer(correctAnswer);
        const line = document.createElement("p");
        line.textContent = "> " + userInput;
        document.getElementById("transcript").appendChild(line);
        input1.value = "";

        if (stage === 1) {
            if (isCorrect) {
                typeWriter("M: Oh, you're finally here...");
                typeWriter("M: It's good to meet you properly, Centurions.");
                typeWriter("M: Do you recall our first foray? You saved LW, LM, and...?");
                stage = 2;
                correctAnswer = "HH";
            } else {
                typeWriter("?: Wub djdlq. Zkr dp L?");
            }
        } else if (stage === 2) {
            if (isCorrect) {
                typeWriter("M: Ah, yes. That was it.");
                typeWriter("M: Then we had a real challenge, didn't we? Jackpot might have been in the right place, but where was Virtue?");
                stage = 3;
                correctAnswer = "Oracle World";
            } else {
                typeWriter("M: Not quite.  ");
            }
        }
        else if (stage === 3) {
            if (isCorrect) {
                typeWriter("M: Very good.");
                typeWriter("M: I'd so like to continue this dance, but it seems we're in a hurry.");
                typeWriter("M: If you want to meet me face-to-face, take the italics out of 'aictraolsitcisc', and check your case file one more time.");
                typeWriter("M: See you soon.").then(function() {
                    input1.disabled = true;
                    form1.hidden = true;
                    disconnectedMessage.hidden = false;
                });
            } else {
                typeWriter("M: Not quite.  ");
            }
        }
    });
});
