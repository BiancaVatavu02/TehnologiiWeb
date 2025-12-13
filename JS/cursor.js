"use strict";
const cursor = document.createElement("div");
cursor.id = "cursor";
document.body.appendChild(cursor);
let hue = 0;
document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
function animateColor() {
    hue = (hue + 2) % 360;
    const col = `hsl(${hue}, 100%, 50%)`;
    cursor.style.backgroundColor = col; // IMPORTANT
    cursor.style.boxShadow = `0 0 15px ${col}`;
    requestAnimationFrame(animateColor);
}
animateColor();
