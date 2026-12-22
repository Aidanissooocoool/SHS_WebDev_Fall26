// Required "ADD THIS" check from top of assignment
var x = document.getElementById("foo");
if (x) {
    x.textContent = "bar";
}

// 1. Change Text & Apply New Class (Steps 9 & 10)
function changeText() {
    var el = document.getElementById("textChange");
    el.innerHTML = "Thanks for liking my Webpage!";
    el.className = "text-success fw-bold";
}

// 2. Scrolling Browser Tab Title (Step 11)
var space = " ";
var pos = 0;
var msg = "User 8";

function Scroll() {
    document.title = msg.substring(pos, msg.length) + space + msg.substring(0, pos);
    pos++;
    if (pos > msg.length) pos = 0;
    window.setTimeout(Scroll, 200);
}
Scroll();

// 3. Display Current Date & Time (Source: W3Schools JS Date)
function showDate() {
    document.getElementById("dateDisplay").innerHTML = Date();
}

// 4. Change Page Background Color (Source: W3Schools HTML DOM Style)
function changeBgColor(color) {
    document.body.style.backgroundColor = color;
}

// 5. Auto-Uppercase Text Input (Source: W3Schools onkeyup event)
function makeUppercase() {
    var input = document.getElementById("fname");
    input.value = input.value.toUpperCase();
}

// 6. Mouseover & Mouseout Box (Source: W3Schools onmouseover / onmouseout)
function mouseOverBox(obj) {
    obj.innerHTML = "You hovered over me!";
    obj.style.backgroundColor = "#ffc107";
}
function mouseOutBox(obj) {
    obj.innerHTML = "Hover over me";
    obj.style.backgroundColor = "#e9ecef";
}

// 7. Button Click Counter (Custom JS variable counter)
var count = 0;
function countClicks() {
    count++;
    document.getElementById("clickCount").innerHTML = count;
}

// 8. Show/Hide Secret Message Toggle (Source: W3Schools style.display)
function toggleSecret() {
    var secret = document.getElementById("secretText");
    if (secret.style.display === "none") {
        secret.style.display = "block";
    } else {
        secret.style.display = "none";
    }
}

// 9. Double-Click Alert Box (Source: W3Schools ondblclick)
function doubleClickAlert() {
    alert("You double-clicked the button!");
}
