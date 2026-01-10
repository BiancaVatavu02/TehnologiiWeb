console.log("Galerie.js incarcat");

document.addEventListener("DOMContentLoaded", function() {

    let currentIndex = 0;
    const mainImage = document.getElementById("carousel-image");

    if (!mainImage) {
        console.error("Imaginea principala nu exista!")
        return;
    }

    const images = mainImage.dataset.images.split(",");

    function showNextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        mainImage.src = images[currentIndex];
    }

    setInterval(showNextImage, 3000);
});