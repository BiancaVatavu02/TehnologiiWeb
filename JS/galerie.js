"use strict";
console.log("galerie.js ruleaza");
document.addEventListener("DOMContentLoaded", () => {
    const images = [
        "../MEDIA/g1.png",
        "../MEDIA/g2.png",
        "../MEDIA/g3.jpg"
    ];
    const mainImage = document.getElementById("carousel-image");
    if (!mainImage) {
        throw new Error("Imaginea nu exista!");
    }
    let currentIndex = 0;
    mainImage.classList.add("zoom");
    function showNextImage() {
        mainImage.classList.remove("zoom");
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            mainImage.src = images[currentIndex];
            mainImage.classList.add("zoom");
        }, 300);
    }
    setInterval(showNextImage, 3000);
});
