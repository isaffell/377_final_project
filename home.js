
// carousel code
const images = [
    "coffee_with_foam.jpg", "matcha.jpg", "veronica.jpg", "wmt_present.jpg"
];
let currentIndex=0; 
function changeImage() {
    currentIndex = (currentIndex +1) % images.length;
    document.getElementById("carousel-image").src = images[currentIndex]
}
setInterval(changeImage, 3000)