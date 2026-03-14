const imageCarusel = document.querySelector(".image-container img");
const img = "images/profile pic ";
let i = 1;
const totalImages = 5;


console.log(imageCarusel)
imageCarusel.addEventListener('click', () => {
    i = i + 1;

    if (i > totalImages) {
        i = 1;
    }

    imageCarusel.src = img + i + ".jpg";

});