var images = [
    "../MEDIA/g1.png",
    "../MEDIA/g2.png",
    "../MEDIA/g3.jpg"
];
var mainImage = document.getElementById("carousel-image");
if (!mainImage) {
    throw new Error("Imaginea principala nu exista!");
}
var currentIndex = 0;
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
}
setInterval(showNextImage, 3000);
