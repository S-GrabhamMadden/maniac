var i = 0;
var introText = 'Welcome, Centurions...';
var speed = 50;

function typeWriter(txt, elementID) {
  if (i < txt.length) {
    document.getElementById(elementID).innerHTML += txt.charAt(i);
    i++;
    setTimeout(function() {
        typeWriter(txt, elementID);
    }, speed);
  }
}

document.addEventListener("DOMContentLoaded", () => {
    //typeWriter(introText, "demo");
    typeWriter("They call me MANIAC... is there a more polite word for a crazy person?", "q1");
});
